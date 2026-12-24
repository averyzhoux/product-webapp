export type ReferenceRow = {
	fullcode?: string;
	anchor?: number;
	brand?: string;
	code?: string;
};

export type ProductRow = {
	i?: number;
	number?: string;
	fullcode?: string;
	code?: string;
	type?: string;
};

export type SearchResult = {
	references: ReferenceRow[];
	products: ProductRow[];
};

export type SearchResponse = SearchResult | { msg: string };

/** 判断响应是不是 { msg } 提示 */
export function isSearchMsg(
	response: SearchResponse,
): response is { msg: string } {
	return "msg" in response;
}

/**
 * 一行结果 = 一条 reference + 它 anchor 指向的 product。
 * refs.anchor 对应 products.i；找不到 product 时 product 为 null。
 */
export type ResultRow = {
	reference: ReferenceRow;
	product: ProductRow | null;
};

/** 每条 reference 各占一行，不按 product 合并。 */
export function buildRows(
	references: ReferenceRow[],
	products: ProductRow[],
): ResultRow[] {
	const productByI = new Map<number, ProductRow>();
	for (const product of products) {
		if (product.i != null) productByI.set(product.i, product);
	}

	return references.map((reference) => ({
		reference,
		product:
			reference.anchor != null ? (productByI.get(reference.anchor) ?? null) : null,
	}));
}
