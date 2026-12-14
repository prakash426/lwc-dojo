@IsTest private class QuotePdfServiceTest {
  private static Quote makeQuote(String status) {
    Account a = new Account(Name = 'Acme'); insert a;
    Opportunity o = new Opportunity(Name = 'O', StageName = 'Prospecting', CloseDate = Date.today(), AccountId = a.Id); insert o;
    Quote q = new Quote(Name = 'Q1', OpportunityId = o.Id, Pricebook2Id = Test.getStandardPricebookId(), Status = status);
    insert q;
    return q;
  }

  @IsTest static void generatesAndLinks() {
    Quote q = makeQuote('Draft');
    Test.startTest();
    String b64 = QuotePdfService.generatePdf(q.Id);
    Test.stopTest();
    System.assertNotEquals(null, b64);
    System.assert(EncodingUtil.base64Decode(b64).toString().startsWith('QUOTE:Q1:'));
    System.assertEquals(1, [SELECT COUNT() FROM ContentDocumentLink WHERE LinkedEntityId = :q.Id]);
    System.assertEquals(1, [SELECT COUNT() FROM ContentVersion WHERE Title LIKE 'Quote-Q1%.pdf']);
  }

  @IsTest static void rejectsNullAndUnknownQuote() {
    try {
      QuotePdfService.generatePdf(null);
      System.assert(false, 'expected exception for null Id');
    } catch (AuraHandledException e) {
      System.assert(e.getMessage().contains('required'));
    }
    try {
      QuotePdfService.generatePdf('0Q0000000000000AAA');
      System.assert(false, 'expected exception for unknown quote');
    } catch (AuraHandledException e) {
      System.assert(e.getMessage().contains('not found'));
    }
  }

  @IsTest static void emailsQuotesWithAttachment() {
    Quote q = makeQuote('Draft');
    Test.startTest();
    QuotePdfService.emailQuotes(new List<Id>{ q.Id });
    Test.stopTest();
    System.assertEquals(1, Limits.getEmailInvocations());
    QuotePdfService.emailQuotes(new List<Id>());
    QuotePdfService.emailQuotes(null);
    QuotePdfService.emailQuotes(new List<Id>{ '0Q0000000000000AAA' });
    System.assertEquals(1, Limits.getEmailInvocations());
  }

  @IsTest static void scheduledRunDeliversDraftsOnly() {
    Quote draft = makeQuote('Draft');
    makeQuote('Approved');
    Test.startTest();
    String jobId = System.schedule('pdf-test', '0 0 0 1 1 ?', new QuotePdfService());
    Test.stopTest();
    System.assertNotEquals(null, jobId);
    System.assertEquals(1, Limits.getEmailInvocations());
    System.assertEquals(draft.Id, [SELECT Id FROM Quote WHERE Status = 'Draft' LIMIT 1].Id);
  }
}
