@IsTest private class CapstoneSalesServiceTest {
  @IsTest static void testConvert() {
    Lead l = new Lead(Company = 'Acme', LastName = 'X', Status = 'New'); insert as user l;
    Id acct = CapstoneSalesService.convertLead(l.Id);
    System.assertNotEquals(null, acct);
    System.assertEquals(true, [SELECT IsConverted FROM Lead WHERE Id = :l.Id].IsConverted);
    System.assertEquals(1, [SELECT COUNT() FROM Opportunity WHERE AccountId = :acct]);
  }
  @IsTest static void rejectsNullAndConverted() {
    try {
      CapstoneSalesService.convertLead(null);
      System.assert(false, 'expected exception for null Id');
    } catch (AuraHandledException e) {
      System.assert(e.getMessage().contains('required'));
    }
    Lead l = new Lead(Company = 'Acme', LastName = 'Y', Status = 'New'); insert as user l;
    CapstoneSalesService.convertLead(l.Id);
    try {
      CapstoneSalesService.convertLead(l.Id);
      System.assert(false, 'expected exception for converted lead');
    } catch (AuraHandledException e) {
      System.assert(e.getMessage().contains('already converted'));
    }
  }
}
