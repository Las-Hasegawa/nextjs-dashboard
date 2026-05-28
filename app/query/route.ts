import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

async function listInvoices() {
	const data = await sql`
    SELECT invoices.amount, customers.name
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE invoices.amount = 666;
  `;

	return data;
}

export async function GET() {
  try {
  	return Response.json(await listInvoices());
  } catch (error) {
  	return Response.json({ error }, { status: 500 });
  }
}


// 最終的に画面に出すデータ（invoiceテーブルのamount,customersテーブルのname）
// SELECT invoices.amount, customers.name
// どの表を基準にするか
// FROM invoices
// ベーステーブルの横にcustomersテーブルを合体させる
// JOIN customers ON invoices.customer_id = customers.id
// 条件で絞り込む（amountが600のもののみ）
// WHERE invoices.amount = 666;
