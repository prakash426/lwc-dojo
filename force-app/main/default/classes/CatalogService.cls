public with sharing class CatalogService {
  @AuraEnabled(cacheable=true)
  public static List<Map<String, Object>> getProducts(String category) {
    List<Product2> prods;
    if (String.isBlank(category) || category == 'All') {
      prods = [SELECT Id, Name, Family FROM Product2 WITH USER_MODE ORDER BY Name LIMIT 50];
    } else {
      prods = [SELECT Id, Name, Family FROM Product2 WHERE Family = :category WITH USER_MODE ORDER BY Name LIMIT 50];
    }
    List<Map<String, Object>> out = new List<Map<String, Object>>();
    for (Product2 p : prods) out.add(new Map<String, Object>{ 'Id' => p.Id, 'Name' => p.Name, 'Price' => 'Contact sales' });
    return out;
  }
}
