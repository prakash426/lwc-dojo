public with sharing class QuotePdfService implements Schedulable {
  // Demo renderer: deterministic text payload. Swap renderPdfBlob for a
  // Visualforce PageReference render in production (getContent cannot run in tests).
  private static Blob renderPdfBlob(Quote q) {
    return Blob.valueOf('QUOTE:' + q.Name + ':' + String.valueOf(q.GrandTotal));
  }

  private static Quote loadQuote(Id quoteId) {
    List<Quote> rows = [SELECT Id, Name, GrandTotal FROM Quote WHERE Id = :quoteId WITH USER_MODE LIMIT 1];
    if (rows.isEmpty()) {
      throw new AuraHandledException('Quote not found or no access.');
    }
    return rows[0];
  }

  @AuraEnabled
  public static String generatePdf(Id quoteId) {
    if (quoteId == null) {
      throw new AuraHandledException('Quote Id is required.');
    }
    if (!Schema.sObjectType.Quote.isAccessible()) {
      throw new AuraHandledException('No access to Quote');
    }
    Quote q = loadQuote(quoteId);
    Blob pdf = renderPdfBlob(q);
    ContentVersion cv = new ContentVersion(Title = 'Quote-' + q.Name + '.pdf', PathOnClient = 'quote.pdf', VersionData = pdf);
    insert as user cv;
    Id docId = [SELECT ContentDocumentId FROM ContentVersion WHERE Id = :cv.Id WITH USER_MODE LIMIT 1].ContentDocumentId;
    insert as user new ContentDocumentLink(ContentDocumentId = docId, LinkedEntityId = quoteId);
    return EncodingUtil.base64Encode(pdf);
  }

  @InvocableMethod(label='Email Quote PDF' description='Generates and emails the quote PDF with attachment')
  public static void emailQuotes(List<Id> ids) {
    if (ids == null || ids.isEmpty()) {
      return;
    }
    Map<Id, Quote> quotes = new Map<Id, Quote>([
      SELECT Id, Name, GrandTotal FROM Quote WHERE Id IN :ids WITH USER_MODE
    ]);
    List<Messaging.Email> outbox = new List<Messaging.Email>();
    for (Id quoteId : ids) {
      if (!quotes.containsKey(quoteId)) {
        continue;
      }
      Quote q = quotes.get(quoteId);
      Blob pdf = renderPdfBlob(q);
      Messaging.EmailFileAttachment att = new Messaging.EmailFileAttachment();
      att.setFileName('Quote-' + q.Name + '.pdf');
      att.setBody(pdf);
      Messaging.SingleEmailMessage m = new Messaging.SingleEmailMessage();
      m.setTargetObjectId(UserInfo.getUserId());
      m.setSubject('Quote PDF');
      m.setPlainTextBody('Quote ' + q.Name + ' attached.');
      m.setFileAttachments(new List<Messaging.EmailFileAttachment>{ att });
      m.setSaveAsActivity(false);
      outbox.add(m);
    }
    if (!outbox.isEmpty()) {
      Messaging.sendEmail(outbox);
    }
  }

  public void execute(SchedulableContext sc) {
    List<Quote> drafts = [SELECT Id FROM Quote WHERE Status = 'Draft' WITH USER_MODE LIMIT 50];
    List<Id> ids = new List<Id>();
    for (Quote q : drafts) {
      ids.add(q.Id);
    }
    emailQuotes(ids);
  }
}
