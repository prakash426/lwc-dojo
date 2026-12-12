@RestResource(urlMapping='/route/*')
global with sharing class RoutingRest {
  @HttpPost
  global static void post() {
    RestRequest req = RestContext.request;
    RestResponse res = RestContext.response;
    if (req == null || req.requestBody == null || req.requestBody.size() == 0) {
      res.statusCode = 400;
      res.responseBody = Blob.valueOf(JSON.serialize(new Map<String, String>{ 'error' => 'Request body is required.' }));
      return;
    }
    Map<String, Object> body;
    try {
      body = (Map<String, Object>) JSON.deserializeUntyped(req.requestBody.toString());
    } catch (JSONException e) {
      res.statusCode = 400;
      res.responseBody = Blob.valueOf(JSON.serialize(new Map<String, String>{ 'error' => 'Invalid JSON body.' }));
      return;
    }
    if (body.get('caseId') == null || String.valueOf(body.get('caseId')) == '') {
      res.statusCode = 400;
      res.responseBody = Blob.valueOf(JSON.serialize(new Map<String, String>{ 'error' => 'caseId is required.' }));
      return;
    }
    try {
      RoutingService.routeCase((Id) body.get('caseId'), String.valueOf(body.get('skill')));
    } catch (Exception e) {
      res.statusCode = 400;
      res.responseBody = Blob.valueOf(JSON.serialize(new Map<String, String>{ 'error' => e.getMessage() }));
      return;
    }
    res.statusCode = 200;
    res.responseBody = Blob.valueOf(JSON.serialize(new Map<String, String>{
      'status' => 'routed',
      'caseId' => String.valueOf(body.get('caseId'))
    }));
  }
}
