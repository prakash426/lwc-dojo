public with sharing class CheckSyncService {
  @AuraEnabled
  public static Integer syncReadings(String payload) {
    List<Object> items;
    try {
      items = (List<Object>) JSON.deserializeUntyped(payload);
    } catch (JSONException e) {
      throw new AuraHandledException('Invalid readings payload.');
    }
    List<Parameter_Reading__c> rows = new List<Parameter_Reading__c>();
    Integer breaches = 0;
    for (Object o : items) {
      Map<String, Object> m;
      try {
        m = (Map<String, Object>) o;
      } catch (TypeException e) {
        throw new AuraHandledException('Invalid readings payload.');
      }
      if (m.get('param') == null || String.valueOf(m.get('param')) == '') {
        throw new AuraHandledException('Reading parameter is required.');
      }
      if (m.get('value') == null || String.valueOf(m.get('value')) == '') {
        throw new AuraHandledException('Reading value must be numeric.');
      }
      Decimal val;
      try {
        val = Decimal.valueOf(String.valueOf(m.get('value')));
      } catch (TypeException e) {
        throw new AuraHandledException('Reading value must be numeric.');
      }
      Parameter_Reading__c r = new Parameter_Reading__c(
        Parameter__c = String.valueOf(m.get('param')),
        Value__c = val
      );
      rows.add(r);
      if (m.get('breach') == true) breaches++;
    }
    if (!rows.isEmpty()) insert as user rows;
    if (breaches > 0) insert as user new Case(Subject = 'Threshold breach x' + breaches, Origin = 'Field');
    return rows.size();
  }
}
