import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, Outlet, Route, Routes, useNavigate, useSearchParams } from "react-router";
import { NotFound } from "./NotFound.tsx";

import {
	buildRows,
	isSearchMsg,
	type SearchResponse,
	type SearchResult,
} from "./search-result.ts";

/**
 * 布局外壳：搜索框放在这一层。
 * 它不随 <Outlet /> 的内容卸载，首页和 /search 之间切换时不会重新挂载，
 * 所以搜索框的 DOM 位置、输入内容和焦点都保持不变。
 */
function Layout() {
	// 搜索框状态提升到这一层，路由切换时不会丢失正在输入的内容
	const [code, setCode] = useState("");
	const navigate = useNavigate();
	const [params] = useSearchParams();
	const urlCode = params.get("code");

	// URL 里的 code 变化时（首次加载 / 浏览器前进后退 / 404 跳回）同步输入框
	useEffect(() => {
		setCode(urlCode ?? "");
	}, [urlCode]);

	function handleSubmit(event: FormEvent) {
		event.preventDefault();
		const trimmed = code.trim();
		if (!trimmed) return;
		navigate(`/search?code=${encodeURIComponent(trimmed)}`);
	}

	return (
		<div className="app">
			<header className="topbar">
				<Link to="/" className="brand">
					产品检索
				</Link>
			</header>

			{/* 整个应用只渲染这一个搜索框，固定在页面顶部 */}
			<div className="slot-search">
				<form className="search-form" onSubmit={handleSubmit} role="search">
					<input
						className="search-input"
						value={code}
						onChange={(e) => setCode(e.target.value)}
						placeholder="输入编号，例如 TO1637"
						aria-label="搜索编号"
						autoFocus
					/>
					<button className="search-btn" type="submit">
						搜索
					</button>
				</form>
			</div>

			<div className="slot-result">
				<Outlet />
			</div>
		</div>
	);
}

function HomePage() {
	return (
		<main className="home">
			<h1 className="home-title">产品检索</h1>
			<p className="home-text">
				输入产品编号开始检索，结果会在独立页面中展示。
			</p>
			<Link to="/search" className="home-link">
				直接打开搜索页 →
			</Link>
		</main>
	);
}

/** 同一次搜索的并发请求复用同一个结果，避免开发模式 StrictMode 下重复打接口 */
const inflight = new Map<string, Promise<SearchResponse>>();

function searchRequest(code: string): Promise<SearchResponse> {
	let request = inflight.get(code);
	if (!request) {
		request = fetch(`/api/search?code=${encodeURIComponent(code)}`)
			.then(async (res) => {
				// 404 时后端的响应体同样带 msg，交给调用方决定如何展示
				if (res.status === 404) {
					return (await res.json()) as SearchResponse;
				}
				if (!res.ok) throw new Error(`请求失败（HTTP ${res.status}）`);
				return (await res.json()) as SearchResponse;
			})
			.finally(() => {
				inflight.delete(code);
			});
		inflight.set(code, request);
	}
	return request;
}

function SearchPage() {
	const [params] = useSearchParams();
	const code = (params.get("code") ?? "").trim();

	const [result, setResult] = useState<SearchResult | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		if (!code) {
			setResult(null);
			setError(null);
			setLoading(false);
			return;
		}
		let cancelled = false;
		setLoading(true);
		setError(null);

		searchRequest(code)
			.then((data) => {
				if (cancelled) return;
				if (isSearchMsg(data)) {
					setResult(null);
					setError(data.msg);
					return;
				}
				setResult(data);
			})
			.catch((err: unknown) => {
				if (cancelled) return;
				setResult(null);
				setError(err instanceof Error ? err.message : "请求失败");
			})
			.finally(() => {
				if (!cancelled) setLoading(false);
			});

		return () => {
			cancelled = true;
		};
	}, [code]);

	const rows = buildRows(result?.references ?? [], result?.products ?? []);

	return (
		<main className="search-page">
			{!code && <p className="search-hint">在上方输入编号后开始检索。</p>}
			{loading && <p className="search-hint">查询中...</p>}
			{error && <p className="search-error">{error}</p>}
			{code && !loading && !error && result && (
				<>
					{rows.length === 0 ? (
						<p className="search-hint">没有匹配的结果。</p>
					) : (
						<ul className="result-list">
							{rows.map(({ reference, product }, index) => (
								<li
									key={`${reference.fullcode ?? reference.code ?? ""}-${index}`}
									className="result-row"
								>
									<div className="result-cell result-cell-ref">
										<span className="result-muted">{reference.brand ?? "—"}</span>
										<span className="result-strong">
											{reference.fullcode ?? reference.code ?? "—"}
										</span>
									</div>

									<div className="result-arrow" aria-hidden="true" />

									<div className="result-cell result-cell-product">
										<span className="result-strong">
											{product?.fullcode ?? product?.code ?? "—"}
										</span>
										<span className="result-muted">
											{product?.type ?? "未知类型"}
										</span>
									</div>
								</li>
							))}
					</ul>
					)}
				</>
			)}
		</main>
	);
}

export function App() {
	return (
		<Routes>
			<Route element={<Layout />}>
				<Route index element={<HomePage />} />
				<Route path="search" element={<SearchPage />} />
				<Route path="*" element={<NotFound />} />
			</Route>
		</Routes>
	);
}
