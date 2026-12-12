public with sharing class PricingEngine {
  public class LineItem {
    @AuraEnabled public String id;
    @AuraEnabled public String name;
    @AuraEnabled public Decimal qty;
    @AuraEnabled public Decimal listPrice;
    @AuraEnabled public Decimal discount;
  }
  public class PricedLine {
    @AuraEnabled public String id;
    @AuraEnabled public String name;
    @AuraEnabled public Decimal qty;
    @AuraEnabled public Decimal unitPrice;
    @AuraEnabled public Decimal extended;
  }
  public class PriceResult {
    @AuraEnabled public List<PricedLine> lines;
    @AuraEnabled public Decimal total;
    @AuraEnabled public Boolean requiresApproval;
  }
  @AuraEnabled
  public static PriceResult priceQuote(String linesJson) {
    List<LineItem> items;
    try {
      items = (List<LineItem>) JSON.deserialize(linesJson, List<LineItem>.class);
    } catch (JSONException e) {
      throw new AuraHandledException('Invalid lines payload.');
    }
    PriceResult res = new PriceResult();
    res.lines = new List<PricedLine>(); res.total = 0; res.requiresApproval = false;
    for (LineItem it : items) {
      if (it.qty == null || it.qty < 0 || it.listPrice == null || it.listPrice < 0) {
        throw new AuraHandledException('Invalid qty/price for ' + it.name);
      }
      Decimal disc = it.discount == null ? 0 : it.discount;
      if (disc < 0 || disc > 100) {
        throw new AuraHandledException('Discount must be between 0 and 100 for ' + it.name);
      }
      Decimal unit = it.listPrice * (1 - disc / 100);
      PricedLine pl = new PricedLine();
      pl.id = it.id; pl.name = it.name; pl.qty = it.qty; pl.unitPrice = unit.setScale(2); pl.extended = (unit * it.qty).setScale(2);
      res.lines.add(pl); res.total += pl.extended;
      if (disc > 20) res.requiresApproval = true;
    }
    res.total = res.total.setScale(2);
    return res;
  }
}
