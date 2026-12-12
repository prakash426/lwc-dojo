@IsTest private class RoutingServiceTest {
  @IsTest static void testRoute() {
    insert as user new Case(Subject = 't', Status = 'New', Origin = 'bot');
    Case c = [SELECT Id FROM Case LIMIT 1];
    RoutingService.routeCase(c.Id, 'General');
    System.assertEquals('Working', [SELECT Status FROM Case WHERE Id = :c.Id].Status);
    System.assertEquals(0, RoutingService.getQueue().size());
  }
  @IsTest static void queueReturnsOnlyNew() {
    insert as user new List<Case>{
      new Case(Subject = 'n', Status = 'New', Origin = 'portal'),
      new Case(Subject = 'w', Status = 'Working', Origin = 'bot')
    };
    List<Case> queue = RoutingService.getQueue();
    System.assertEquals(1, queue.size());
    System.assertEquals('n', queue[0].Subject);
  }
  @IsTest static void nullCaseThrows() {
    try {
      RoutingService.routeCase(null, 'General');
      System.assert(false, 'expected exception for null Id');
    } catch (AuraHandledException e) {
      System.assert(e.getMessage().contains('required'));
    }
  }
}
