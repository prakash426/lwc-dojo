@IsTest private class CatalogServiceTest {
  @IsTest static void returnsProducts() {
    insert new Product2(Name = 'Widget');
    System.assertEquals(1, CatalogService.getProducts('All').size());
  }
  @IsTest static void filtersByFamily() {
    insert new List<Product2>{
      new Product2(Name = 'Boot', Family = 'Footwear'),
      new Product2(Name = 'Pack', Family = 'Bags')
    };
    System.assertEquals(2, CatalogService.getProducts('All').size());
    System.assertEquals(2, CatalogService.getProducts(null).size());
    List<Map<String, Object>> boots = CatalogService.getProducts('Footwear');
    System.assertEquals(1, boots.size());
    System.assertEquals('Boot', boots[0].get('Name'));
    System.assertEquals(0, CatalogService.getProducts('Nope').size());
  }
}
