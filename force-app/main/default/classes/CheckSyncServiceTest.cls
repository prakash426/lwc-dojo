@IsTest private class CheckSyncServiceTest {
  @IsTest static void testSyncWithBreach() {
    String payload = '[{"param":"Vibration","value":95,"breach":true},{"param":"Temp","value":20,"breach":false}]';
    Integer n = CheckSyncService.syncReadings(payload);
    System.assertEquals(2, n);
    System.assertEquals(1, [SELECT COUNT() FROM Case WITH USER_MODE]);
    System.assertEquals(95, [SELECT Value__c FROM Parameter_Reading__c WHERE Parameter__c = 'Vibration' LIMIT 1].Value__c);
  }
  @IsTest static void testSyncEmpty() {
    System.assertEquals(0, CheckSyncService.syncReadings('[]'));
    System.assertEquals(0, [SELECT COUNT() FROM Case WITH USER_MODE]);
  }
  @IsTest static void rejectsBadPayload() {
    try {
      CheckSyncService.syncReadings('not json');
      System.assert(false, 'expected exception for malformed JSON');
    } catch (AuraHandledException e) {
      System.assert(e.getMessage().contains('Invalid readings payload'));
    }
    try {
      CheckSyncService.syncReadings('[{"param":"Vibration","value":null,"breach":false}]');
      System.assert(false, 'expected exception for null value');
    } catch (AuraHandledException e) {
      System.assert(e.getMessage().contains('numeric'));
    }
    try {
      CheckSyncService.syncReadings('[{"value":10,"breach":false}]');
      System.assert(false, 'expected exception for missing param');
    } catch (AuraHandledException e) {
      System.assert(e.getMessage().contains('parameter is required'));
    }
    try {
      CheckSyncService.syncReadings('[1]');
      System.assert(false, 'expected exception for wrong item shape');
    } catch (AuraHandledException e) {
      System.assert(e.getMessage().contains('Invalid readings payload'));
    }
    System.assertEquals(0, [SELECT COUNT() FROM Parameter_Reading__c]);
  }
}
