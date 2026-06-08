import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import React from 'react';
import {
	ArrowUpRightIcon,
	CheckIcon,
	CopyIcon,
	GithubLogoIcon,
	MagnifyingGlassIcon,
	WarningIcon,
} from '@phosphor-icons/react';
import { useMemo, useState } from 'react';
import './CommandExplorer.css';

type Command = {
	name: string;
	category: '构建' | '评估' | '精修' | '增强' | '修复';
	description: string;
};

const commands: Command[] = [
	{ name: 'craft', category: '构建', description: '从塑形到浏览器验证，完成整套界面。' },
	{ name: 'shape', category: '构建', description: '在写代码前锁定信息层级与视觉方向。' },
	{ name: 'extract', category: '构建', description: '把重复模式提炼成令牌和组件。' },
	{ name: 'critique', category: '评估', description: '检查层级、清晰度与情绪表达。' },
	{ name: 'audit', category: '评估', description: '审计无障碍、性能与响应式质量。' },
	{ name: 'polish', category: '精修', description: '完成发布前的系统化细节校准。' },
	{ name: 'distill', category: '精修', description: '移除装饰噪声，让核心意图更清楚。' },
	{ name: 'harden', category: '精修', description: '补齐错误、溢出、国际化和边界状态。' },
	{ name: 'animate', category: '增强', description: '加入解释关系与反馈状态的动效。' },
	{ name: 'colorize', category: '增强', description: '建立有角色分工的色彩系统。' },
	{ name: 'typeset', category: '增强', description: '修正字体选择、比例与阅读节奏。' },
	{ name: 'layout', category: '增强', description: '重构空间、网格与视觉节拍。' },
	{ name: 'delight', category: '增强', description: '加入克制但可被记住的体验细节。' },
	{ name: 'adapt', category: '修复', description: '让内容在不同设备上重新编排。' },
	{ name: 'optimize', category: '修复', description: '减少加载与渲染成本。' },
	{ name: 'clarify', category: '修复', description: '让按钮、提示与错误文案更明确。' },
];

const categories = ['全部', '构建', '评估', '精修', '增强', '修复'] as const;

function CopyButton({ command }: { command: string }) {
	const [state, setState] = useState<'idle' | 'copying' | 'success' | 'error'>('idle');

	const copy = async () => {
		setState('copying');
		try {
			await navigator.clipboard.writeText(`/impeccable ${command}`);
			setState('success');
			window.setTimeout(() => setState('idle'), 1800);
		} catch {
			setState('error');
			window.setTimeout(() => setState('idle'), 2200);
		}
	};

	const label = {
		idle: '复制命令',
		copying: '正在复制',
		success: '已复制',
		error: '复制失败',
	}[state];

	return (
		<button
			className={`copy-button copy-button--${state}`}
			type="button"
			onClick={copy}
			disabled={state === 'copying'}
			aria-label={`${label}：/impeccable ${command}`}
		>
			{state === 'success' ? <CheckIcon weight="bold" /> : state === 'error' ? <WarningIcon /> : <CopyIcon />}
			<span>{label}</span>
		</button>
	);
}

export default function CommandExplorer() {
	const [category, setCategory] = useState<(typeof categories)[number]>('全部');
	const [query, setQuery] = useState('');
	const reduceMotion = useReducedMotion();

	const filtered = useMemo(() => {
		const normalized = query.trim().toLowerCase();
		return commands.filter((command) => {
			const matchesCategory = category === '全部' || command.category === category;
			const matchesQuery =
				normalized.length === 0 ||
				command.name.includes(normalized) ||
				command.description.toLowerCase().includes(normalized);
			return matchesCategory && matchesQuery;
		});
	}, [category, query]);

	return (
		<div className="command-explorer">
			<div className="command-toolbar">
				<div className="command-filters" aria-label="按命令类型筛选">
					{categories.map((item) => (
						<button
							key={item}
							type="button"
							aria-pressed={category === item}
							onClick={() => setCategory(item)}
						>
							{item}
						</button>
					))}
				</div>
				<label className="command-search">
					<span className="sr-only">搜索命令</span>
					<MagnifyingGlassIcon aria-hidden="true" />
					<input
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						placeholder="搜索命令"
						type="search"
					/>
				</label>
			</div>

			<div className="command-list" aria-live="polite">
				<AnimatePresence mode="popLayout" initial={false}>
					{filtered.map((command) => (
						<motion.article
							layout={!reduceMotion}
							key={command.name}
							className="command-row"
							initial={reduceMotion ? false : { opacity: 0, y: 8 }}
							animate={{ opacity: 1, y: 0 }}
							exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
							transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
						>
							<p className="command-category">{command.category}</p>
							<div>
								<h3>/impeccable {command.name}</h3>
								<p>{command.description}</p>
							</div>
							<CopyButton command={command.name} />
						</motion.article>
					))}
				</AnimatePresence>

				{filtered.length === 0 && (
					<div className="command-empty">
						<p>没有匹配的命令。</p>
						<button type="button" onClick={() => { setQuery(''); setCategory('全部'); }}>
							清除筛选
						</button>
					</div>
				)}
			</div>

			<div className="command-source">
				<p>这里展示 16 个常用入口，完整版本包含 23 个命令。</p>
				<a href="https://github.com/pbakaus/impeccable" target="_blank" rel="noreferrer">
					<GithubLogoIcon weight="fill" />
					查看完整仓库
					<ArrowUpRightIcon />
				</a>
			</div>
		</div>
	);
}
