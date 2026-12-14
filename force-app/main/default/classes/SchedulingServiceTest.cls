@IsTest private class SchedulingServiceTest {
  @IsTest static void dayPlanAndReschedule() {
    ServiceAppointment sa = new ServiceAppointment(Subject = 'Fix', Status = 'Scheduled', SchedStartTime = DateTime.now(), SchedEndTime = DateTime.now().addHours(2), City = 'Austin', State = 'TX');
    insert sa;
    List<ServiceAppointment> plan = SchedulingService.getDayPlan();
    System.assertEquals(1, plan.size());
    System.assertEquals('Austin', plan[0].City);
    SchedulingService.reschedule(sa.Id, 1);
    ServiceAppointment after = [SELECT SchedStartTime, SchedEndTime FROM ServiceAppointment WHERE Id = :sa.Id];
    System.assert(after.SchedStartTime > sa.SchedStartTime);
    System.assert(after.SchedEndTime > sa.SchedEndTime);
  }
  @IsTest static void rejectsNullArgs() {
    try {
      SchedulingService.reschedule(null, 1);
      System.assert(false, 'expected exception for null Id');
    } catch (AuraHandledException e) {
      System.assert(e.getMessage().contains('required'));
    }
    ServiceAppointment sa = new ServiceAppointment(Subject = 'Fix', Status = 'Scheduled');
    insert sa;
    try {
      SchedulingService.reschedule(sa.Id, null);
      System.assert(false, 'expected exception for null shift');
    } catch (AuraHandledException e) {
      System.assert(e.getMessage().contains('required'));
    }
  }
}
