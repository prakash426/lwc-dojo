@IsTest
private class PortalServiceTest {
    @IsTest static void internalUserWithoutAccountSeesNothing() {
        // Running user has no AccountId -> empty, and no cross-account leakage possible.
        System.assertEquals(0, PortalService.getMyCases().size());
    }
    @IsTest static void nullCaseThrows() {
        try {
            PortalService.getCaseFiles(null);
            System.assert(false, 'expected exception');
        } catch (AuraHandledException ex) {
            System.assert(ex.getMessage().contains('required'));
        }
    }
    @IsTest static void caseWithoutFilesReturnsEmpty() {
        Case c = new Case(Subject = 'x', Status = 'New', Origin = 'Web');
        insert c;
        System.assertEquals(0, PortalService.getCaseFiles(c.Id).size());
    }
    @IsTest static void caseWithFilesReturnsDocuments() {
        Case c = new Case(Subject = 'x', Status = 'New', Origin = 'Web');
        insert c;
        ContentVersion cv = new ContentVersion(Title = 'spec.pdf', PathOnClient = 'spec.pdf', VersionData = Blob.valueOf('hi'));
        insert cv;
        Id docId = [SELECT ContentDocumentId FROM ContentVersion WHERE Id = :cv.Id LIMIT 1].ContentDocumentId;
        insert new ContentDocumentLink(ContentDocumentId = docId, LinkedEntityId = c.Id);
        List<ContentDocument> docs = PortalService.getCaseFiles(c.Id);
        System.assertEquals(1, docs.size());
        System.assertEquals('spec.pdf', docs[0].Title);
        System.assertNotEquals(null, docs[0].ContentSize);
    }
}
