@IsTest private class OpsTelemetryServiceTest {
  @IsTest static void telemetryAndSnapshot() {
    List<OpsTelemetryService.Point> pts = OpsTelemetryService.getTelemetry('hour', 10);
    System.assertEquals(10, pts.size());
    System.assertEquals('hour-0', pts[0].bucket);
    System.assertEquals(0, pts[0].value);
    OpsTelemetryService.emailSnapshot('hour');
    System.assertEquals(1, Limits.getEmailInvocations());
  }
  @IsTest static void defaultsAndCapsLimit() {
    System.assertEquals(100, OpsTelemetryService.getTelemetry('day', null).size());
    System.assertEquals(100, OpsTelemetryService.getTelemetry('day', 5000).size());
    System.assertEquals(2, OpsTelemetryService.getTelemetry('region', 2).size());
  }
}
