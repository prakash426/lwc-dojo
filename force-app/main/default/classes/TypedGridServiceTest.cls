@IsTest private class TypedGridServiceTest {
  @IsTest static void queriesAndRejects() {
    insert new Account(Name = 'G');
    System.assertEquals(1, TypedGridService.queryGrid('Account', '', 10).size());
    try { TypedGridService.queryGrid('Nope__c', '', 10); System.assert(false); }
    catch (AuraHandledException e) { System.assert(true); }
  }
  @IsTest static void filtersBySearchKey() {
    insert new List<Account>{ new Account(Name = 'Acme'), new Account(Name = 'Globex') };
    List<SObject> hits = TypedGridService.queryGrid('Account', 'acm', 10);
    System.assertEquals(1, hits.size());
    System.assertEquals('Acme', hits[0].get('Name'));
    System.assertEquals(0, TypedGridService.queryGrid('Account', 'zzz-no-match', 10).size());
    System.assertEquals(2, TypedGridService.queryGrid('Account', null, 10).size());
  }
  @IsTest static void clampsLimitAndRejectsBlankObject() {
    insert new List<Account>{ new Account(Name = 'A1'), new Account(Name = 'A2'), new Account(Name = 'A3') };
    System.assertEquals(2, TypedGridService.queryGrid('Account', '', 2).size());
    System.assertEquals(3, TypedGridService.queryGrid('Account', '', null).size());
    try { TypedGridService.queryGrid(null, '', 10); System.assert(false); }
    catch (AuraHandledException e) { System.assert(e.getMessage().contains('Unknown object')); }
    try { TypedGridService.queryGrid('', '', 10); System.assert(false); }
    catch (AuraHandledException e) { System.assert(e.getMessage().contains('Unknown object')); }
    try { TypedGridService.queryGrid('Case', '', 10); System.assert(false); }
    catch (AuraHandledException e) { System.assert(e.getMessage().contains('no Name field')); }
  }
}
