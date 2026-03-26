export const Stats = () => /* html */ `
<section class="stats">
	<div class="stats__inner">
		<div class="stats__grid">
			<div class="stat-card">
				<div class="stat-card__icon">
					<img src="/icons/car.svg" alt="Car Icon" />
				</div>
				<div class="stat-card__number">9999</div>
				<div class="stat-card__label">HAPPY CAR</div>
			</div>

			<div class="stat-card">
				<div class="stat-card__icon stat-card__icon--stars">
					<img src="/icons/start.svg" alt="Start Icon" />
				</div>
				<div class="stat-card__number">30</div>
				<div class="stat-card__label">AWARDS</div>
			</div>

			<div class="stat-card">
				<div class="stat-card__icon stat-card__icon--people">
					<img src="/icons/people.svg" alt="People Icon" />
				</div>
				<div class="stat-card__number">
					120<sup class="stat-card__plus">+</sup>
				</div>
				<div class="stat-card__label">COOP BRAND</div>
			</div>

			<div class="stat-card">
				<div class="stat-card__icon">
					<img src="/icons/call.svg" alt="Call Icon" />
				</div>
				<div class="stat-card__number stat-card__number--red">12</div>
				<div class="stat-card__label">STORE MMK</div>
			</div>
		</div>
	</div>
</section>
`;
