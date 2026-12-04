import React from "react";
import Head from "next/head";
import Link from "next/link";
import Header from "@/components/Header";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon, CheckIcon, BugIcon, ZapIcon } from "lucide-react";

export default function Changelog() {
    return (
        <>
            <Head>
                <title>StratGen Changelog | Version History & Updates</title>
                <meta name="description" content="Stay updated with the latest StratGen releases, new features, bug fixes, and improvements to our algorithmic trading and backtesting platform." />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="keywords" content="stratgen changelog, updates, version history, algorithmic trading updates, backtesting platform updates, trading software releases" />
                <meta property="og:title" content="StratGen Changelog | Version History & Updates" />
                <meta property="og:description" content="Stay updated with the latest StratGen releases, new features, bug fixes, and improvements to our algorithmic trading and backtesting platform." />
                <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
                <meta name="bingbot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
                <link rel="canonical" href="https://www.stratgensoft.com/changelog" />

                {/* Open Graph / Facebook */}
                <meta property="og:site_name" content="StratGen" />
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="en_US" />
                <meta property="og:url" content="https://www.stratgensoft.com/changelog" />
                <meta property="og:title" content="StratGen Changelog | Version History & Updates" />
                <meta property="og:description" content="Stay updated with the latest StratGen releases, new features, bug fixes, and improvements to our algorithmic trading and backtesting platform." />
                <meta property="og:image" content="https://www.stratgensoft.com/stratgen_manual_images/homescreen.jpg" />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="StratGen Changelog | Version History & Updates" />
                <meta name="twitter:description" content="Stay updated with the latest StratGen releases, new features, bug fixes, and improvements to our algorithmic trading and backtesting platform." />
                <meta name="twitter:image" content="https://www.stratgensoft.com/stratgen_manual_images/homescreen.jpg" />

                <link rel="icon" href="/stratgen_manual_images/newlogo2025.ico" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "WebPage",
                            "name": "StratGen Changelog",
                            "description": "Version history and updates for StratGen algorithmic trading platform",
                            "url": "https://www.stratgensoft.com/changelog",
                            "mainEntity": {
                                "@type": "SoftwareApplication",
                                "name": "StratGen",
                                "url": "https://www.stratgensoft.com/",
                                "applicationCategory": "FinancialApplication",
                                "operatingSystem": "Windows 10, Windows 11"
                            },
                            "breadcrumb": {
                                "@type": "BreadcrumbList",
                                "itemListElement": [
                                    {
                                        "@type": "ListItem",
                                        "position": 1,
                                        "name": "Home",
                                        "item": "https://www.stratgensoft.com/"
                                    },
                                    {
                                        "@type": "ListItem",
                                        "position": 2,
                                        "name": "Changelog",
                                        "item": "https://www.stratgensoft.com/changelog"
                                    }
                                ]
                            }
                        })
                    }}
                />
            </Head>

            <div className="bg-background min-h-screen flex flex-col">
                <Header />

                {/* Hero Section */}
                <section className="py-14 md:py-16 px-4 sm:px-6 lg:px-8 border-b border-border/80">
                    <div className="max-w-4xl mx-auto">
                        <div>
                            <Button variant="ghost" size="sm" asChild className="mb-6 -ml-3 text-muted-foreground hover:text-foreground">
                                <Link href="/">
                                    <ArrowLeftIcon className="mr-2 h-4 w-4" />
                                    Back to Home
                                </Link>
                            </Button>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                                StratGen Changelog
                            </h1>
                            <p className="text-xl text-muted-foreground">
                                Release history, new features, engine improvements, and bug fixes for the StratGen Windows desktop platform.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Changelog Content */}
                <section className="py-12 px-4 md:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto space-y-8">


                        {/* Version 1.4.1 */}
                        <Card className="border-2 border-primary/20 shadow-lg">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-bold tracking-tight">Version 1.4.1</h2>
                                        <Badge className="bg-primary text-primary-foreground">Latest</Badge>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Released: December 2026
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features &amp; Capabilities
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Azores Automatic Separate Long &amp; Short Walk-Forward Fallback:</strong> When a Both-side walk-forward returns zero passing strategies, the local StratGen Azores 1.0 engine now automatically retries Long-only and Short-only walk-forwards separately, stitches and audits the combined out-of-sample equity curve against your Ret/DD and Max Drawdown goals, saves the combined strategy to Portfolio, and exports clean combined <code>_LS_Combined_</code> strategy code (NinjaTrader 8, Python, and TradeStation).
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Multi-Clause Intent Parsing &amp; Parameter Inference in Azores 1.0:</strong> Upgraded <code>StrategyIntentParser</code> and <code>StrategyIntentGraph</code> to handle multi-clause entry prompts with fail-closed gating, automatic 4-slot parameter inference (P1–P4) for compound entry signals, dual In-Sample (<code>_IS</code>) / Walk-Forward (<code>_WFO</code>) NinjaTrader 8 C# export, preservation of already-registered custom MiniSignals, and respect for parameterless signals (<code>HasP1=false</code> / <code>HasP2=false</code>) to eliminate redundant parameter sweeps.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Updated Intraday ES Strategy Quick Prompt:</strong> Refined the one-click Intraday ES Strategy Copilot chip for 1-minute ES Long/Short walk-forward discovery (ChoppinessIndex, VWAP, RSI, VROC with Low prices, 15:30 session close, 1095d IS / 365d OOS, Ret/DD &gt; 2, Max DD &lt; $25k).
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>In-Process v2 Tensor Engine:</strong> Replaced external Lean launcher process spawning for Desktop UI Backtest, Walk-Forward, and Combined Portfolio runs with the new in-process v2 Tensor Engine, featuring full custom MiniSignal directional mirroring and expanded indicator support (ADX, Aroon, RVI, ForceIndex, ElderRay, CMO).
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Pyramiding Support (v2 Tensor Engine):</strong> Added multi-contract pyramiding support (up to 10 contracts) inside the v2 Tensor Engine.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Open Interest Data &amp; Signals:</strong> Added optional 7th-column <code>OpenInterest</code> CSV ingestion (fully backward-compatible with 6-column files), configurable Open Interest entry/exit signals, live-safe NinjaTrader 8 <code>OpenInterestSeries</code> wrappers, and TradeStation/Python export support.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>AI Workflow Profit &amp; Robustness Filters:</strong> Unified Min Ret/DD into a single AI Workflow setting and added a Min Net Profit $ filter enforced across backtest candidate screening, walk-forward OOS acceptance, and combined portfolio evaluation.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        Improvements &amp; Optimizations
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Smart Signal Selection &amp; Minimum Trade Enforcement:</strong> Prioritized clean zero-parenthesis parameterized signals (<code>PrevRSI</code>/<code>RSI</code>, <code>PrevVROC</code>/<code>VROC</code>) to avoid exhausting the 10,000-combo in-sample cap, and enforced <code>BacktestMinTrades</code> across in-sample selection and walk-forward candidate ranking so ultra-low-trade outliers cannot crowd out real strategies in the top-10 WFO queue.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>ChartTensors Disk Cache In-Place Overwrite &amp; LRU Cap:</strong> Keyed <code>.sgbars</code> / <code>.sgchart</code> disk cache files by normalized path so data updates overwrite in place instead of accumulating orphaned cache files across restarts, with automatic background LRU pruning (4 GB cap, 14-day expiration, and <code>.tmp</code> cleanup).
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Portfolio <code>Both*</code> NinjaTrader 8 Code Export:</strong> Enabled direct NinjaTrader 8 C# code export for combined Long+Short (<code>Both*</code>) rows in the Portfolio tab—matching TradeStation and Python export—and ensured combined exports always write under the clean <code>_LS_Combined_</code> filename instead of a stale <code>_Short</code>/<code>_Long</code> suffix.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>USD Currency Formatting in Batch WFO Summaries:</strong> Standardized OOS Net Profit formatting in Batch Walk-Forward summary tables to <code>en-US</code> USD currency.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Binary Bar Tensor Cache &amp; AVX2 Vectorized Simulator:</strong> Added memory-mapped Structure-of-Arrays (<code>.sgbars</code> / <code>.sgbcache</code>) bar caching with O(log N) window slicing, global indicator memoization, zero-allocation timestamp parsing, and an AVX2 bitmask simulator with flat-bar skipping.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Simulation Fast Paths:</strong> Added flat-bar exit evaluation bypasses and Walk-Forward debug I/O bypasses to accelerate large batch runs.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes &amp; Parity
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Futures Tick Size Alignment in Tensor Engine:</strong> Fixed <code>ResolveTickSize</code> in <code>DesktopWalkForwardTensorEngine</code> where Silver (SI) was grouped with Gold (GC/MGC) at 0.10 (20× too large). Aligned SI/SIL (0.005), RB/HO (0.0001), RTY/M2K (0.10), FDAX (0.50), NKD (5.0), PL (0.10), PA (0.50), 6A/6C/6N/6S (0.00005), E7 (0.0001), and J7 (0.000001) with CME/Eurex contract specs.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Copilot Prompt Parsing Hardening:</strong> Prevented currency amounts like $2000 from being misread as calendar years, fixed <code>TryExtractWalkForwardMaxStrategies</code> so phrases like &quot;max 2 conditions&quot; no longer override &quot;top 20 strategies&quot;, and added active Long/Short branch synthesis for <code>Close &lt;= PriorDayLow</code>.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Cleaner Walk-Forward Window Management:</strong> Closed failed walk-forward windows instead of clearing open result grids, and snapshotted/staged Long WFO windows prior to Short backtest cache pruning during separate Long+Short fallback runs.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>100% NinjaTrader 8 Trade-by-Trade Parity &amp; 1-to-1 CSV Sync:</strong> Aligned market order fills (next-bar Open clamped to [Low, High]), bar-close PT/SL/Trailing Stop evaluation, Keltner Channel calculations, TSF offsets, lagged OHLCV-to-indicator comparisons, and <code>BarsRequiredToTrade</code> gating. Uncapped OOS and canonical replay trade ledgers so per-window and aggregate OOS metrics match exported <code>_trades.csv</code> files 1-to-1.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Walk-Forward &amp; Multi-Platform Export Fixes:</strong>
                                                <ul className="mt-2 ml-4 space-y-1.5 list-disc">
                                                    <li>Enforced intraday RTH session windows, same-day exit lockouts, <code>barsAgo</code> bounds guards, and hardened WFO boundary exits in NinjaTrader 8 exports; bypassed session close gates on daily bars and pre-cached COT indicators.</li>
                                                    <li>Fixed TradeStation EasyLanguage walk-forward boundary exits, missing semicolons, and <code>.els</code> source export alongside <code>.eld</code>.</li>
                                                    <li>Upgraded Python QuantConnect combined and walk-forward exports with rolling window indicators, position sizing, intra-trade tracking, periodic risk management, and Open Interest support; harmonized COT/COT4 aliases across exporters.</li>
                                                </ul>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Custom MiniSignal Routing &amp; Date Alignment Fixes:</strong> Routed PSAR, CCI, MFI, and Donchian to built-in catalog signals instead of custom MiniSignals, fixed <code>CS0103</code> custom MiniSignal errors, and aligned single-span WFO dates.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 1.4 */}
                        <Card className="border-2 border-primary/20 shadow-lg">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-bold tracking-tight">Version 1.4</h2>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Released: October 29, 2026
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>v2 Tensor Backtest &amp; Walk-Forward Engine:</strong> New in-memory v2 Tensor Engine that significantly speeds up backtesting and walk-forward optimization.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Faster Multi-Window Walk-Forward:</strong> Evaluate strategy combinations and rolling walk-forward windows in seconds across multi-year datasets.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Continuous Out-of-Sample Replay:</strong> Replay Long, Short, and Combined walk-forward windows chronologically and keep window summary metrics synced with the combined trade ledger.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Pyramiding in v2 Tensor Engine:</strong> Added multi-contract pyramiding support across backtests, walk-forward windows, portfolio replays, and code exports.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Monthly Profit Target &amp; Stop Loss Limits:</strong> Added monthly profit target and monthly stop loss risk controls with automatic monthly resets.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Shared Indicator Caching:</strong> Pre-computed indicators and custom signals are now cached in memory and shared across parallel backtest threads.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Faster Portfolio Saving:</strong> Streamlined saving backtest winners and walk-forward results directly to the portfolio with full trade logs and equity curves.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes &amp; Parity
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Order Fill Alignment:</strong> Updated bar-close signals to fill at the next bar&apos;s open price with slippage for more accurate trade execution parity.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Indicator &amp; Lookback Fixes:</strong> Aligned Keltner Channel calculations, warmup bars, and historical bar lookback comparisons with exported strategy code.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 1.3 */}
                        <Card className="border-2 border-primary/20 shadow-lg">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-bold tracking-tight">Version 1.3</h2>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Released: October 6, 2026
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>AI Copilot Conversational Studio:</strong> Built-in autonomous quantitative assistant in Settings (<code>Settings -&gt; AI Copilot</code>). Formulate, backtest, walk-forward validate, and export algorithmic trading strategies in plain English without writing code.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Autonomous Tool Dispatching:</strong> AI Copilot autonomously compiles C# boolean rules, runs parallel backtest simulations, orchestrates multi-window Walk-Forward matrices, and formats performance metrics live.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Roslyn C# Live Rule Compilation:</strong> Validates strategy logic at runtime using the Microsoft Roslyn compiler, automatically self-correcting any syntax or type errors before simulations are launched.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Cloud BYOK (Bring Your Own Key) & Provider Hub:</strong> Support for OpenRouter (100+ models), Anthropic Claude (with Anthropic Workspace ID support), OpenAI ChatGPT, and Google Gemini Cloud, alongside the built-in StratGen Azores 1.0 quantitative engine.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Quick Prompt Chips:</strong> One-click automated workflows including <em>Build Swing NQ Strategy</em>, <em>Intraday ES Strategy</em> (with strict 15:30 session liquidation), and <em>Energies Strategy</em>.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Required Signals Column:</strong> Added a dedicated "Required" checkbox column in the Signals tab to mandate baseline indicators (regime filters, Elliott Wave, Choppiness Index) across all generated strategy combinations.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Configurable Rule Counts:</strong> Directly configure <code># Of Entry Rules</code> and <code># Of Exit Rules</code> in Strategy Settings to govern rule combination depth.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Intraday Session Close Guardrails:</strong> Dedicated <code>Exit On Session Close</code> toggle and exact <code>Session Close Time</code> (e.g. 15:30) prevent overnight margin risk for day-trading setups while allowing swing strategies to run unconstrained.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Dollar-Formatted Drawdown:</strong> Strategy Results and chart metrics now display maximum drawdown formatted in real currency dollars (e.g. <code>-$29,942.50</code>).
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>NinjaTrader 8 Parity:</strong> Enforced strict bar-close profit target and stop loss exits to achieve 100% trade execution parity between StratGen simulations and NinjaTrader 8.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Portfolio Persistence:</strong> Automated saving of winning candidates and rolling walk-forward matrices directly into the <code>Portfolio/</code> folder as structured JSON artifacts.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Backtest Optimization Ceiling:</strong> Introduced configurable ceiling limits to prevent combinatorial runaway and guarantee responsive search cycles.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Parity
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Walk-Forward Custom Signal Persistence:</strong> Preserved custom MiniSignals across batch walk-forward candidates and out-of-sample windows.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Single-Combo Debug Isolation:</strong> Isolated single-combo debug replays to prevent ledger bloat during multi-combo runs.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Donchian & KAMA Alignment:</strong> Resolved indicator lookback offsets and warmup gating to ensure exact match with NinjaTrader 8 indicators.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 1.1.4 */}
                        <Card className="border-2 border-primary/20 shadow-lg">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-bold tracking-tight">Version 1.1.4</h2>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Released: July 6, 2026
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Backtest Engine Redesign:</strong> Re-designed the backtest engine to be much more efficient with data flows, backtesting entry logic, and exit logic.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Reliability
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Combined Strategy Fixes:</strong> Fixed numerous bugs regarding combined long and short strategies.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 1.0.4 */}
                        <Card className="border-2 border-primary/20 shadow-lg">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-bold tracking-tight">Version 1.0.4</h2>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Released: April 29, 2026
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Portfolio Monte Carlo:</strong> Added Monte Carlo simulation for portfolio strategies.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>New Signal Types:</strong> Added Donchian and Elliott Wave signals.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Reversal Behavior:</strong> Updated opposite signals so they can flip positions instead of waiting for a flat state.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>AI Workflow Export:</strong> Removed an avoidable stall in the AI workflow export path.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Export File Names:</strong> Plain backtest portfolio exports now use normal timestamped names instead of <code>_WF_Stitched_...</code> names.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Signal Readability:</strong> Made Donchian and Elliott Wave signals easier to read.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Reliability
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Backtest Stability:</strong> Fixed a bug where backtests could hang.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Part 3 VM Wait:</strong> Added a safety timeout to the Part 3 VM wait.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Combined Portfolio Summaries:</strong> Recomputed missing summary and runtime fields from stitched equity curves instead of leaving stale values from the first source JSON.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Portfolio Adds:</strong> Fixed duplicate portfolio adds.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Buy and Hold Curves:</strong> Fixed buy and hold mark-to-market equity curves.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Highest and Lowest Params:</strong> Fixed a parameter miscount in Highest and Lowest.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Pyramiding Exits:</strong> Fixed NinjaTrader pyramiding exits so they scale out correctly.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Interface Fixes:</strong> Fixed icons, the overfit popup, and combined return/drawdown calculations.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 1.0.31 */}
                        <Card className="border-2 border-primary/20 shadow-lg">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-bold tracking-tight">Version 1.0.31</h2>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Released: March 26, 2026
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Incubation Month Setting:</strong> Added incubation month as a configurable setting.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Z-Score Added:</strong> Added z-score support.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Template Updates:</strong> Updated templates to work with the new settings.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Reliability
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Pyramiding Guard:</strong> Disabled pyramiding when max entries is set to 1.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Threshold Consistency:</strong> Patched the threshold inconsistency issue.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 1.0.3 */}
                        <Card className="border-2 border-primary/20 shadow-lg">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-bold tracking-tight">Version 1.0.3</h2>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Released: March 23, 2026
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Position Sizing Testing and Pyramiding:</strong> Added position sizing testing with multiple modes including fixed dollar risk, percentage equity, and fixed notional, along with pyramiding entry and exit types.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Portfolio Management and Analytics:</strong> Added a portfolio feature to save and load strategies, track incubation performance, rename strategies in the portfolio menu, and analyze portfolio correlations.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Monte Carlo Recording:</strong> Added Monte Carlo recording support.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Template Compatibility:</strong> Updated templates to work with the new settings.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>AI Workflow Messaging:</strong> Added more info to the AI workflow message.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Strategy Name Normalization:</strong> Hardened strategy-name normalization at the source so invalid characters are cleaned before names are persisted or passed into walk-forward.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Combined Result Qualification:</strong> Downstream combined-result qualification now follows the selected goal metric and configured threshold instead of being hardcoded to RetDDGoal and Sharpe greater than or equal to 1.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Reliability
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Tick Calculation Fix:</strong> Fixed an incorrect tick calculation.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Walk-Forward Continuity:</strong> Fixed walk-forward so it is continuous and matches NinjaTrader more closely.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>KAMA Code Export Fix:</strong> Fixed KAMA code export.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Backtest Loading Fix:</strong> Fixed a blank screen issue while loading backtests.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Walk-Forward Result Coverage:</strong> Fixed walk-forward missing some trade results and corrected mismatched data in some walk-forward workflows.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 1.0.2 */}
                        <Card className="border-2 border-primary/20 shadow-lg">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-bold tracking-tight">Version 1.0.2</h2>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Released: February 25, 2026
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>AI Workflows:</strong> Added AI workflows to automate your research.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>AI Workflow Auto-Combine:</strong> AI workflows now automatically combine outputted strategy code.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Symbol Search:</strong> Added symbol search.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        Performance Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Workflow Defaults:</strong> Updated recommended default AI workflow settings and added better default WF settings.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Workflow Summaries:</strong> Added a better summary for AI workflow outputs.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>AIWF Candidate Stability:</strong> AIWF now snapshots and restores combo config per candidate run.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Backtest Guardrails:</strong> Added a backtest ceiling limit and clamped WF median ret/dd close to 0.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Save Flow Reliability:</strong> Added debounce on save changes and one global cancellation token.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Backtest Accuracy Fixes:</strong> Fixed timezone issue, bar-shifting backtests, and order fill resolution.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Window Ordering Fix:</strong> Fixed window ordering.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Monte Carlo Stability:</strong> Fixed Monte Carlo VM leak/runaway worker and added more cleanup on Monte Carlo chart close.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Result Write Contention Fix:</strong> Resolved result file write contention (`UnauthorizedAccessException`).
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.9.9 */}
                        <Card className="border-2 border-primary/20 shadow-lg">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-bold tracking-tight">Version 0.9.9</h2>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Released: January 12, 2026
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        Performance Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>History Data Caching:</strong> Added caching of historical data to significantly speed up walk-forward analysis and large-scale backtests.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Large Optimization Performance Fixes:</strong> Resolved performance bottlenecks affecting bigger optimization runs.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Signal Update Fix:</strong> Fixed issue where some signals were not updating correctly during <code>OnData</code> processing.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Expression Engine Upgrade:</strong> Replaced NCalc with Roslyn-based evaluation for improved execution speed and scalability.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Expanded Walk-Forward Code Export:</strong> Added TradeStation and Python walk-forward code generation support.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Reduced Logging Overhead:</strong> Further optimized backtest execution by reducing unnecessary logging.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>


                        {/* Version 0.9.8 */}
                        <Card className="border-2 border-primary/20 shadow-lg">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-bold tracking-tight">Version 0.9.8</h2>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Released: December 10, 2025
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        Performance Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Optimized Walk-Forward Performance:</strong> Improved walk-forward optimization execution speed and responsiveness for faster iteration on parameter sets.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Walk-Forward Finalizing Message Fix:</strong> Resolved issue where walk-forward runs could get stuck on a finalizing status message.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>European Slippage Decimal Fix:</strong> Fixed slippage input parsing so comma decimals (e.g., <code>1,5</code>) work correctly for European locales.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Walk-Forward Stop Handling Fix:</strong> Fixed walk-forward tests not ending properly if you click stop.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>UI Polish:</strong> Updated the StratGen logo.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.9.7 */}
                        <Card className="border-2 border-primary/20 shadow-lg">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-bold tracking-tight">Version 0.9.7</h2>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Released: October 27, 2025
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Walk-Forward Optimization:</strong> Implemented comprehensive walk-forward optimization feature for robust out-of-sample testing. This advanced technique divides your data into multiple in-sample and out-of-sample periods, optimizing parameters on in-sample data and testing on out-of-sample data to validate strategy robustness and reduce overfitting risk.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Walk-Forward Export & Visualization:</strong> Added ability to export walk-forward optimization results to CSV format and view comprehensive equity charts showing performance across all walk-forward periods, making it easier to analyze strategy consistency over time.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Walk-Forward Trades Display Fix:</strong> Resolved issue where walk-forward trades were not showing properly in the results view, ensuring complete visibility of all trades across walk-forward periods.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>News Events Backtesting Fix:</strong> Fixed critical issue where news events (CPI, PPI, ISM, Jobs, Housing, Oil EIA Report, Natural Gas EIA Report) were not generating any trades during backtesting, ensuring proper fundamental signal integration.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Monte Carlo OOS Trade Selection Fix:</strong> Corrected issue where Monte Carlo simulations were not using the proper trades for out-of-sample (OOS) analysis, improving the accuracy of robustness testing and risk assessment.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.9.6 */}
                        <Card className="border border-border/40">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-bold tracking-tight">Version 0.9.6</h2>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Released: October 17, 2025
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        Performance Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Multi-Core Backtesting Performance:</strong> Significantly increased individual backtest performance by efficiently utilizing multiple CPU cores, resulting in faster optimization runs and reduced testing time for complex strategies.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Optimized Backtest Code:</strong> Enhanced individual backtest code optimization for improved execution speed and memory efficiency during strategy testing.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Data Import Fix:</strong> Resolved issue where importing second or tick data was not working properly, ensuring accurate high-resolution data analysis for intraday strategies.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Startup Settings Fix:</strong> Fixed startup settings mismatch that could cause configuration inconsistencies when launching the application.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>NinjaTrader Code Generation Fix:</strong> Resolved issue with NinjaTrader code generation when using stops and indicator exits together, ensuring proper order management in exported strategies.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Custom Signals Performance Fix:</strong> Fixed performance lag issues that occurred with custom signals on some backtests, improving overall testing speed and responsiveness.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.9.5 */}
                        <Card className="border border-border/40">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-bold tracking-tight">Version 0.9.5</h2>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Released: October 1, 2025
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Custom Signals with C# Code:</strong> Added the ability to write your own C# code to create proprietary signals for use with StratGen entries and exits. This powerful feature allows advanced users to implement custom trading logic and indicators that aren't available in the standard signal library.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Custom Signals Code Export Fix:</strong> Resolved issue where custom signals were not properly exporting into generated code, ensuring your proprietary signals are correctly included in NinjaTrader, TradeStation, and Python exports.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Custom Signals Template Saving Fix:</strong> Fixed issue where custom signals were not being saved properly in templates, allowing you to now save and reuse your custom signal configurations across different strategies.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Exit After N Bars Fix:</strong> Corrected issue where setting "Exit after n bars" to 1 would incorrectly exit after 2 bars instead, ensuring precise bar-count based exit timing.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Multi-Symbol Label Update Fix:</strong> Fixed issue where the multi-symbol label was not updating properly when switching between different symbol configurations in portfolio analysis.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.9.4 */}
                        <Card className="border border-border/40">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold tracking-tight">Version 0.9.4</h2>
                                    <div className="text-sm text-muted-foreground">
                                        Released: September 15, 2025
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Economic Indicator Signals:</strong> Added comprehensive economic data signals including CPI (Consumer Price Index), PPI (Producer Price Index), ISM (Institute for Supply Management), Jobs reports, Housing data, Oil EIA Report, and Natural Gas EIA Report for fundamental analysis integration.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Advanced Chart Pattern Recognition:</strong> Implemented DoubleBottom and HeadAndShoulders pattern detection algorithms for enhanced technical analysis and automated pattern-based trading signals.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Improvements & Fixes
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Pattern Recognition Optimization:</strong> Optimized DoubleBottom and HeadAndShoulders pattern detection algorithms for improved accuracy and reduced false signals in volatile market conditions.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Stop Loss Order Management Fix:</strong> Resolved critical issue where stop losses were not properly cancelling when indicator-based exits were triggered, ensuring proper risk management and order execution.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Entry Delay Resolution:</strong> Fixed entry delay issues affecting certain signals, improving signal timing accuracy and reducing latency in strategy execution.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.9.3 */}
                        <Card className="border border-border/40">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold tracking-tight">Version 0.9.3</h2>
                                    <div className="text-sm text-muted-foreground">
                                        Released: September 5, 2025
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Template Settings Management:</strong> Added ability to save and load template settings for faster strategy setup and configuration management.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Improvements & Fixes
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Logging Optimization:</strong> Removed unnecessary logging to improve application performance and reduce system resource usage.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.9.2 */}
                        <Card className="border border-border/40">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold tracking-tight">Version 0.9.2</h2>
                                    <div className="text-sm text-muted-foreground">
                                        Released: August 29, 2025
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Signal Search and Filter:</strong> Added ability to search and filter signals for easier navigation and discovery of specific trading indicators and strategies.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.9.1 */}
                        <Card className="border border-border/40">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold tracking-tight">Version 0.9.1</h2>
                                    <div className="text-sm text-muted-foreground">
                                        Released: August 21, 2025
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>High Order Fill Resolution:</strong> Added enhanced fill resolution for more accurate order execution simulation and backtesting precision.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Multiple Symbol Backtests:</strong> Implemented support for backtesting multiple symbols simultaneously for comprehensive portfolio analysis.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Consolidation, GapDown and GapUp Signals:</strong> Added new market pattern recognition signals for consolidation periods and gap trading strategies.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Cup and Handle Pattern Detection:</strong> Implemented advanced pattern recognition for cup and handle formations in price action analysis.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Fixed Incorrect Fills with TP, SL and NBars Profit:</strong> Resolved issue where incorrect fills occurred when Take Profit, Stop Loss, and NBars Profit were set together, ensuring proper order execution logic.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Fixed Incorrect Fills with TP and SL on Same Bar:</strong> Corrected fill logic when both Take Profit and Stop Loss orders hit on the same bar, improving backtesting accuracy.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Fixed Entries with Profit Target Timing:</strong> Resolved issue where entries would incorrectly trigger at the same time as a profit target, ensuring proper order sequencing.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Fixed History Bars Size:</strong> Corrected issue where history bars were not large enough for certain calculations, improving indicator accuracy.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Fixed Candlestick Pattern Detection:</strong> Improved candlestick pattern detection algorithms that were previously too strict, enhancing pattern recognition accuracy.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Fixed Portfolio Code Generation:</strong> Resolved issue with code generation on the portfolio side where parameterized variables were incorrectly handled.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.9 */}
                        <Card className="border border-border/40">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold tracking-tight">Version 0.9</h2>
                                    <div className="text-sm text-muted-foreground">
                                        Released: August 7, 2025
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Volume and MTD Signals:</strong> Added new Volume-based and Month-to-Date (MTD) signals for enhanced market analysis and timing strategies.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Parameterized Variables for Indicators:</strong> Enhanced indicator flexibility by adding parameterized variables for some indicators, allowing for more customizable analysis.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Enhanced Error Logging:</strong> Added more in-depth error logs for better debugging and troubleshooting capabilities.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Improvements & Fixes
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>NinjaTrader-Compatible Fill Logic:</strong> Changed fill logic for stop losses to match NinjaTrader behavior, ensuring consistent results across platforms.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Bar Open Fill Logic:</strong> Updated fill logic to execute on bar open similar to NinjaTrader for improved accuracy in backtesting results.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.8 */}
                        <Card className="border border-border/40">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold tracking-tight">Version 0.8</h2>
                                    <div className="text-sm text-muted-foreground">
                                        Released: August 1, 2025
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Enhanced Profit Target & Stop Loss Options:</strong> Added ticks and $ per contract profit target, stop loss and trail stop functionality for more precise risk management and position sizing.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Stop Loss Cancellation Fix:</strong> Fixed issue where stop loss orders would sometimes not cancel properly when profit target was hit, ensuring proper order management.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Return/Drawdown Sorting Fix:</strong> Resolved issue where return/drawdown values were not sorting numerically, improving results analysis and interpretation.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>NinjaTrader Backtest Matching:</strong> Fixed issue where some strategies were not matching properly in NinjaTrader backtests, ensuring consistent results across platforms.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>WMA Calculation Fix:</strong> Corrected Weighted Moving Average (WMA) calculation algorithm for more accurate technical analysis results.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.7 */}
                        <Card className="border border-border/40">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold tracking-tight">Version 0.7</h2>
                                    <div className="text-sm text-muted-foreground">
                                        Released: July 24, 2025
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>PivotPoint & FibPivotPoints Entry/Exit Signals:</strong> Added new pivot point and Fibonacci pivot point indicators for enhanced entry and exit signal generation.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Quarter, QTD, YTD Entry/Exit Signals:</strong> Implemented quarterly, quarter-to-date, and year-to-date based entry and exit signals for seasonal trading strategies.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>WMA Entry/Exit Signals:</strong> Added Weighted Moving Average (WMA) based entry and exit signals for improved trend analysis.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>OHLC Entry/Exit Signals:</strong> Implemented Open, High, Low, Close (OHLC) based entry and exit signals for price action trading strategies.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>VWAP Period Fix:</strong> Resolved issues with VWAP period calculations for more accurate volume-weighted average price analysis.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Memory Leak Fix:</strong> Fixed potential memory leak during optimizations, improving system stability and performance during long optimization runs.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Portfolio Systems Display Fix:</strong> Resolved issue where portfolio systems would sometimes not show properly, ensuring consistent portfolio visibility.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.6 */}
                        <Card className="border border-border/40">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold tracking-tight">Version 0.6</h2>
                                    <div className="text-sm text-muted-foreground">
                                        Released: July 2025
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Correlation Heatmap:</strong> Added comprehensive correlation analysis visualization to identify relationships between different trading instruments and strategies.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Optimized QuantConnect Backtest Framework:</strong> Enhanced integration with QuantConnect's backtesting framework for improved performance and reliability.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>NinjaTrader Code Integration:</strong> Added NinjaTrader code export functionality directly to the portfolio page for seamless strategy deployment.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Strategy Name Management:</strong> Implemented automatic saving of strategy names to portfolio for better organization and tracking.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Correlation Analysis Window:</strong> Added dedicated correlation analysis window for in-depth statistical analysis of trading relationships.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Portfolio Management:</strong> Enhanced portfolio functionality with ability to save backtests, remove saved backtests, and view combined portfolio equity curves with comprehensive statistics.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Data Appending System:</strong> Implemented data appending to ID system in portfolio for improved data management and tracking.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes & Improvements
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>VWAP Indicator Fix:</strong> Resolved issues with VWAP (Volume Weighted Average Price) indicator calculations for more accurate technical analysis.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Long/Short Strategy Portfolio Fix:</strong> Fixed issues with long and short strategies display and management in the portfolio section.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Simulation Finalization Fix:</strong> Resolved issue where simulations would sometimes get stuck at the finalizing stage, improving overall system reliability.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.5 */}
                        <Card className="border border-border/40">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold tracking-tight">Version 0.5</h2>
                                    <div className="text-sm text-muted-foreground">
                                        Released: January 2025
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Enhanced Optimization Capabilities:</strong> Added ability to optimize PT (Profit Target), SL (Stop Loss), TR (Trailing Stop), Nbars (Number of Bars), and NbarsProfit parameters for more comprehensive strategy optimization.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Exit by Indicators Fix:</strong> Fixed issue where exit by indicators was not properly testing all optimizations, ensuring comprehensive backtesting results across all parameter combinations.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.4 */}
                        <Card className="border border-border/40">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold tracking-tight">Version 0.4</h2>
                                    <div className="text-sm text-muted-foreground">
                                        Released: December 2024
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Enhanced Signal Analysis:</strong> Improved signal detection algorithms for better accuracy in identifying trading opportunities.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Performance Optimizations:</strong> Faster backtesting engine with improved memory management for large datasets.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Data Import Issues:</strong> Resolved issues with importing certain CSV formats and improved error handling.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Version 0.3 */}
                        <Card className="border border-border/40">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold tracking-tight">Version 0.3</h2>
                                    <div className="text-sm text-muted-foreground">
                                        Released: November 2024
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <ZapIcon className="h-5 w-5 text-primary" />
                                        New Features
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Code Generation:</strong> Automatic code generation for NinjaTrader, TradeStation, and Python platforms.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Robustness Testing:</strong> Added Monte Carlo simulations and walk-forward analysis capabilities.
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>600+ Signals:</strong> Expanded signal library with over 600 technical and fundamental indicators.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <BugIcon className="h-5 w-5 text-orange-500" />
                                        Bug Fixes
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <strong>UI Improvements:</strong> Fixed various user interface issues and improved overall user experience.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-16 px-4 md:px-6 lg:px-8 bg-muted/30">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold mb-4">Ready to Experience the Latest Features?</h2>
                        <p className="text-xl text-muted-foreground mb-8">
                            Get started with StratGen today and access all the latest improvements and features.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" asChild>
                                <Link href="/#pricing">
                                    Get Started Now
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link href="/user-manual">
                                    View User Manual
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
                            <div className="max-w-sm">
                                <p className="font-bold text-lg text-foreground mb-3">StratGen</p>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    Professional algorithmic trading platform by WeTradeLabs Inc. for quantitative research, backtesting, robustness validation, and automated code export.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
                                <div>
                                    <p className="text-xs font-semibold tracking-wider text-foreground mb-4">Platform</p>
                                    <ul className="space-y-2.5">
                                        <li>
                                            <Link href="/#features" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                                Capabilities
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/#screenshots" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                                Screenshots
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/#faq" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                                FAQ
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/user-manual" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                                User Manual
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/#pricing" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                                Pricing
                                            </Link>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold tracking-wider text-foreground mb-4">Resources</p>
                                    <ul className="space-y-2.5">
                                        <li>
                                            <Link href="/what-is-stratgen" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                                What is StratGen?
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/changelog" className="text-sm text-primary font-medium transition-colors">
                                                Changelog
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/#disclaimer" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                                Risk Disclaimer
                                            </Link>
                                        </li>
                                        <li>
                                            <a href="mailto:jacob@wetradelabs.com?subject=StratGen&body=Hey%2C%20I%20am%20interested%20in%20StratGen%20and%20wanted%20to%20know%20more!" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                                Contact Support
                                            </a>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold tracking-wider text-foreground mb-4">Legal</p>
                                    <ul className="space-y-2.5">
                                        <li>
                                            <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                                Privacy Policy
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/terms-and-conditions" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                                Terms &amp; Conditions
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/#disclaimer" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                                Trading Risk Disclosure
                                            </Link>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold tracking-wider text-foreground mb-4">Contact</p>
                                    <a href="mailto:jacob@wetradelabs.com?subject=StratGen&body=Hey%2C%20I%20am%20interested%20in%20StratGen%20and%20wanted%20to%20know%20more!" className="text-sm text-primary hover:text-primary/80 font-medium">
                                        jacob@wetradelabs.com
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 pt-8 border-t border-border/60 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
                            <p className="text-xs text-muted-foreground">
                                © {new Date().getFullYear()} WeTradeLabs Inc. All rights reserved. StratGen™ is a trademark of WeTradeLabs Inc.
                            </p>
                            <div className="flex items-center gap-6 text-xs text-muted-foreground">
                                <Link href="/privacy-policy" className="hover:text-primary transition-colors">
                                    Privacy Policy
                                </Link>
                                <Link href="/terms-and-conditions" className="hover:text-primary transition-colors">
                                    Terms &amp; Conditions
                                </Link>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
