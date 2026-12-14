public with sharing class TypedGridService {
  @AuraEnabled(cacheable=true)
  public static List<SObject> queryGrid(String objectApiName, String searchKey, Integer limitSize) {
    if (String.isBlank(objectApiName) || !Schema.getGlobalDescribe().containsKey(objectApiName)) {
      throw new AuraHandledException('Unknown object');
    }
    if (!Schema.getGlobalDescribe().get(objectApiName).getDescribe().fields.getMap().containsKey('Name')) {
      throw new AuraHandledException('Object has no Name field');
    }
    Integer lim = Math.min(limitSize == null ? 50 : limitSize, 200);
    String pattern = '%';
    String soql;
    if (String.isBlank(searchKey)) {
      soql = 'SELECT Id, Name FROM ' + String.escapeSingleQuotes(objectApiName) + ' WITH USER_MODE ORDER BY Name LIMIT :lim';
    } else {
      pattern = '%' + String.escapeSingleQuotes(searchKey) + '%';
      soql = 'SELECT Id, Name FROM ' + String.escapeSingleQuotes(objectApiName) + ' WHERE Name LIKE :pattern WITH USER_MODE ORDER BY Name LIMIT :lim';
    }
    return Database.query(soql);
  }
}
