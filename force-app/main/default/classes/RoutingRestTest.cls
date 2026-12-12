@IsTest private class RoutingRestTest {
  private static void mockPost(String jsonBody) {
    RestRequest req = new RestRequest();
    req.requestUri = '/services/apexrest/route/';
    req.httpMethod = 'POST';
    req.requestBody = Blob.valueOf(jsonBody);
    RestResponse res = new RestResponse();
    RestContext.request = req;
    RestContext.response = res;
  }

  @IsTest static void routesValidCase() {
    insert as user new Case(Subject = 'bot chat', Status = 'New', Origin = 'bot');
    Id caseId = [SELECT Id FROM Case LIMIT 1].Id;
    mockPost(JSON.serialize(new Map<String, String>{ 'caseId' => String.valueOf(caseId), 'skill' => 'General' }));
    RoutingRest.post();
    System.assertEquals(200, RestContext.response.statusCode);
    System.assertEquals('Working', [SELECT Status FROM Case WHERE Id = :caseId].Status);
    Map<String, Object> out = (Map<String, Object>) JSON.deserializeUntyped(RestContext.response.responseBody.toString());
    System.assertEquals('routed', out.get('status'));
  }

  @IsTest static void rejectsMissingCaseId() {
    mockPost(JSON.serialize(new Map<String, String>{ 'skill' => 'General' }));
    RoutingRest.post();
    System.assertEquals(400, RestContext.response.statusCode);
    System.assert(RestContext.response.responseBody.toString().contains('caseId is required'));
  }

  @IsTest static void rejectsMalformedJson() {
    mockPost('not json{');
    RoutingRest.post();
    System.assertEquals(400, RestContext.response.statusCode);
    System.assert(RestContext.response.responseBody.toString().contains('Invalid JSON'));
  }

  @IsTest static void rejectsEmptyBody() {
    RestRequest req = new RestRequest();
    req.requestUri = '/services/apexrest/route/';
    req.httpMethod = 'POST';
    RestContext.request = req;
    RestContext.response = new RestResponse();
    RoutingRest.post();
    System.assertEquals(400, RestContext.response.statusCode);
    System.assert(RestContext.response.responseBody.toString().contains('Request body is required'));
  }

  @IsTest static void rejectsUnknownCase() {
    mockPost(JSON.serialize(new Map<String, String>{ 'caseId' => '500000000000000AAA', 'skill' => 'General' }));
    RoutingRest.post();
    System.assertEquals(400, RestContext.response.statusCode);
  }
}
