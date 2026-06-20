function InventoryTable({ items }) {

  return (

<table>

<thead>

<tr>

<th>Name</th>
<th>Stock</th>
<th>Usage Rate</th>
<th>Days Left</th>
<th>Stockout Date</th>
<th>Status</th>

</tr>

</thead>

<tbody>

{
items.map(item => (

<tr key={item._id}>

<td>
{item.name}
</td>

<td>
{item.currentStock}
</td>

<td>
{item.dailyUsageRate}
</td>

<td>
{Math.round(
 item.daysRemaining
)}
</td>

<td>
{
item.predictedStockoutDate
}
</td>

<td>

{
item.needsReorder
?
"⚠ Alert"
:
"✅ Safe"
}

</td>

</tr>

))
}

</tbody>

</table>

  );
}

export default InventoryTable;