public with sharing class FileHubService {
  @AuraEnabled(cacheable=true)
  public static List<Map<String, Object>> listFiles(Id parentId) {
    List<ContentDocumentLink> links = [SELECT ContentDocumentId, ContentDocument.Title FROM ContentDocumentLink WHERE LinkedEntityId = :parentId WITH USER_MODE LIMIT 50];
    List<Map<String, Object>> out = new List<Map<String, Object>>();
    for (ContentDocumentLink l : links) out.add(new Map<String, Object>{ 'Id' => l.ContentDocumentId, 'Title' => l.ContentDocument.Title });
    return out;
  }
  @AuraEnabled
  public static String downloadFile(Id docId) {
    List<ContentVersion> rows = [SELECT VersionData FROM ContentVersion WHERE ContentDocumentId = :docId AND IsLatest = true WITH USER_MODE LIMIT 1];
    if (rows.isEmpty()) {
      throw new AuraHandledException('File not found or no access.');
    }
    return EncodingUtil.base64Encode(rows[0].VersionData);
  }
}
