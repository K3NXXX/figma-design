import { useState } from 'react'
import '../components/Page.css'
import { backlogItems, wishlistItems, type BacklogPriority } from '../data'
import './BacklogPage.css'

type BacklogTab = 'To play' | 'Wishlist' | 'On hold'

const PRIORITY_COLOR: Record<BacklogPriority, string> = {
	High: 'backlog-badge--high',
	Medium: 'backlog-badge--medium',
	Low: 'backlog-badge--low',
}

const highItems = backlogItems.filter(g => g.priority === 'High')
const medItems = backlogItems.filter(g => g.priority === 'Medium')
const lowItems = backlogItems.filter(g => g.priority === 'Low')

const parseHours = (s: string) => parseInt(s.match(/\d+/)?.[0] ?? '0', 10)
const highHours = highItems.reduce(
	(acc, g) => acc + parseHours(g.hoursTobeat),
	0,
)
const medHours = medItems.reduce((acc, g) => acc + parseHours(g.hoursTobeat), 0)
const lowHours = lowItems.reduce((acc, g) => acc + parseHours(g.hoursTobeat), 0)

export function BacklogPage() {
	const [activeTab, setActiveTab] = useState<BacklogTab>('To play')

	const TABS: { label: string; count: number; tab: BacklogTab }[] = [
		{ label: 'To play', count: backlogItems.length, tab: 'To play' },
		{ label: 'Wishlist', count: wishlistItems.length, tab: 'Wishlist' },
		{ label: 'On hold', count: 2, tab: 'On hold' },
	]

	return (
		<main className='page-main backlog-main'>
			<div className='container'>
				<div className='backlog-title-row'>
					<h1 className='text-h1'>Backlog</h1>
					<button className='backlog-add-btn text-button'>+ Add game</button>
				</div>

				<div className='backlog-controls'>
					<div className='backlog-tabs' role='tablist'>
						{TABS.map(({ label, count, tab }) => (
							<button
								key={tab}
								role='tab'
								aria-selected={activeTab === tab}
								className={`backlog-tab text-button${activeTab === tab ? ' backlog-tab--active' : ''}`}
								onClick={() => setActiveTab(tab)}
							>
								{label}&nbsp;{count}
							</button>
						))}
					</div>
					<select className='backlog-sort text-button' aria-label='Sort order'>
						<option>Sort: Priority</option>
						<option>Sort: Title</option>
						<option>Sort: Hours</option>
					</select>
				</div>

				<section className='backlog-section'>
					<h2 className='backlog-section-label text-h2'>Up next</h2>
					<div className='backlog-list'>
						{backlogItems.map(game => (
							<div key={game.id} className='backlog-row'>
								<span className='backlog-row__num text-caption'>
									{String(game.num).padStart(2, '0')}
								</span>
								<img
									className='backlog-row__cover'
									src={game.image}
									alt={game.title}
								/>
								<div className='backlog-row__info'>
									<span className='backlog-row__title text-h3'>{game.title}</span>
									<span className='backlog-row__genre text-caption'>{game.genre}</span>
								</div>
								<div className='backlog-row__meta'>
									<span className={`backlog-badge text-caption ${PRIORITY_COLOR[game.priority]}`}>
										{game.priority}
									</span>
									<span className='backlog-row__time text-caption'>{game.hoursTobeat}</span>
								</div>
								<div className='backlog-row__spacer' aria-hidden='true' />
								<button className='backlog-start-btn text-button'>Start playing</button>
							</div>
						))}
					</div>
				</section>

				<section className='backlog-section'>
					<h2 className='backlog-section-label text-h2'>Wishlist</h2>
					<div className='backlog-wishlist-grid'>
						{wishlistItems.map(item => (
							<div key={item.id} className='wish-card'>
								<div className='wish-card__cover'>
									<img
										className='wish-card__img'
										src={item.image}
										alt={item.title}
									/>
								</div>
								<div className='wish-card__body'>
									<span className='wish-card__title text-h3'>{item.title}</span>
									<div className='wish-card__price-row'>
										<span className='wish-card__price text-caption'>
											{item.price}
										</span>
										{item.discount && (
											<span className='wish-card__discount text-caption'>
												{item.discount}
											</span>
										)}
									</div>
									<button className='wish-card__btn text-caption'>
										Move to backlog
									</button>
								</div>
							</div>
						))}
					</div>
				</section>

				<section className='backlog-section'>
					<h2 className='backlog-section-label text-h2'>Priorities</h2>
					<div className='backlog-priorities-grid'>
						<div className='prio-card'>
							<div className='prio-card__header'>
								<span className='prio-dot prio-dot--high' />
								<span className='prio-card__label text-h3'>High priority</span>
							</div>
							<span className='prio-card__meta text-caption'>
								{highItems.length} games · ≈{highHours} h to beat
							</span>
							<div className='prio-card__thumbs'>
								{highItems.slice(0, 3).map(g => (
									<img
										key={g.id}
										className='prio-thumb'
										src={g.image}
										alt={g.title}
									/>
								))}
							</div>
						</div>

						<div className='prio-card'>
							<div className='prio-card__header'>
								<span className='prio-dot prio-dot--medium' />
								<span className='prio-card__label text-h3'>
									Medium priority
								</span>
							</div>
							<span className='prio-card__meta text-caption'>
								{medItems.length} games · ≈{medHours} h to beat
							</span>
							<div className='prio-card__thumbs'>
								{medItems.slice(0, 3).map(g => (
									<img
										key={g.id}
										className='prio-thumb'
										src={g.image}
										alt={g.title}
									/>
								))}
							</div>
						</div>

						<div className='prio-card'>
							<div className='prio-card__header'>
								<span className='prio-dot prio-dot--low' />
								<span className='prio-card__label text-h3'>Low priority</span>
							</div>
							<span className='prio-card__meta text-caption'>
								{lowItems.length} game · ≈{lowHours} h to beat
							</span>
							<div className='prio-card__thumbs'>
								{lowItems.slice(0, 3).map(g => (
									<img
										key={g.id}
										className='prio-thumb'
										src={g.image}
										alt={g.title}
									/>
								))}
							</div>
						</div>
					</div>
				</section>
			</div>
		</main>
	)
}
