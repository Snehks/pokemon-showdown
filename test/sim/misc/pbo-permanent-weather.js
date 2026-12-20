'use strict';

const assert = require('./../../assert');
const common = require('./../../common');

const FORMAT = 'gen9pbonpcnationaldex';

let battle;

describe('PBO Permanent Weather', () => {
	afterEach(() => {
		battle.destroy();
	});

	for (const ability of ['cloudnine', 'airlock', 'drizzle', 'sandstream', 'snowwarning', 'primordialsea']) {
		it(`keeps locked sunlight effective when ${ability} switches in`, () => {
			battle = common.createBattle({ formatid: FORMAT }, [
				[{ species: 'Golduck', ability: 'damp', moves: ['splash'] },
					{ species: 'Golduck', ability, moves: ['raindance', 'surf'] }],
				[{ species: 'Camerupt', ability: 'solidrock', moves: ['splash'] }],
			]);
			const field = battle.field;
			field.weather = field.pboPermaWeather = 'desolateland';
			field.weatherState = battle.initEffectState({ id: field.weather, duration: 0 });
			field.pboLockedWeather = true;
			const target = battle.p2.active[0];
			battle.makeChoices('switch 2', 'move splash');
			battle.makeChoices('move raindance', 'move splash');
			battle.makeChoices('move surf', 'move splash');
			assert.equal(target.hp, target.maxhp);
			assert(battle.log.some(line => line.includes('|-fail|') && line.includes('Desolate Land')));
			assert.equal(field.clearWeather(), false);
		});
	}

	it('should persist permanent weather across turns', () => {
		battle = common.createBattle({ formatid: FORMAT }, [
			[{ species: 'Pikachu', ability: 'static', moves: ['thunderbolt'] }],
			[{ species: 'Blissey', ability: 'naturalcure', moves: ['softboiled'] }],
		]);
		const status = battle.dex.conditions.get('raindance');
		battle.field.weather = status.id;
		battle.field.weatherState = battle.initEffectState({ id: status.id });
		battle.field.weatherState.duration = 0;
		battle.field.pboPermaWeather = status.id;
		battle.singleEvent('FieldStart', status, battle.field.weatherState, battle.field, null, null);
		battle.eachEvent('WeatherChange', null);

		for (let i = 0; i < 10; i++) {
			battle.makeChoices('move thunderbolt', 'move softboiled');
		}
		assert.equal(battle.field.weather, 'raindance', 'Permanent rain should persist');
	});

	it('should restore permanent weather after temporary weather expires', () => {
		battle = common.createBattle({ formatid: FORMAT }, [
			[{ species: 'Blissey', ability: 'naturalcure', moves: ['sunnyday', 'softboiled'] }],
			[{ species: 'Blissey', ability: 'naturalcure', moves: ['softboiled'] }],
		]);
		const status = battle.dex.conditions.get('raindance');
		battle.field.weather = status.id;
		battle.field.weatherState = battle.initEffectState({ id: status.id });
		battle.field.weatherState.duration = 0;
		battle.field.pboPermaWeather = status.id;
		battle.singleEvent('FieldStart', status, battle.field.weatherState, battle.field, null, null);
		battle.eachEvent('WeatherChange', null);

		battle.makeChoices('move sunnyday', 'move softboiled');
		assert.equal(battle.field.weather, 'sunnyday', 'Sun should override rain');

		for (let i = 0; i < 5; i++) {
			battle.makeChoices('move softboiled', 'move softboiled');
		}
		assert.equal(battle.field.weather, 'raindance', 'Permanent rain should restore after sun expires');
	});

	it('permanent weather wins over lead ability weather at battle start', () => {
		battle = common.createBattle({ formatid: FORMAT }, [
			[{ species: 'Torkoal', ability: 'drought', moves: ['splash'] }],
			[{ species: 'Blissey', ability: 'naturalcure', moves: ['softboiled'] }],
		]);
		assert.equal(battle.field.weather, 'sunnyday', 'Drought should have set sun');

		const status = battle.dex.conditions.get('raindance');
		battle.field.weather = status.id;
		battle.field.weatherState = battle.initEffectState({ id: status.id });
		battle.field.weatherState.duration = 0;
		battle.field.pboPermaWeather = status.id;
		battle.singleEvent('FieldStart', status, battle.field.weatherState, battle.field, null, null);
		battle.eachEvent('WeatherChange', null);

		assert.equal(battle.field.weather, 'raindance', 'Permanent rain should overwrite Drought sun');

		for (let i = 0; i < 5; i++) {
			battle.makeChoices('move splash', 'move softboiled');
		}
		assert.equal(battle.field.weather, 'raindance', 'Permanent rain should persist');
	});

	it('Air Lock suppresses effective weather but permanent weather field remains', () => {
		battle = common.createBattle({ formatid: FORMAT }, [
			[{ species: 'Rayquaza', ability: 'airlock', moves: ['splash'] }],
			[{ species: 'Blissey', ability: 'naturalcure', moves: ['softboiled'] }],
		]);
		const status = battle.dex.conditions.get('raindance');
		battle.field.weather = status.id;
		battle.field.weatherState = battle.initEffectState({ id: status.id });
		battle.field.weatherState.duration = 0;
		battle.field.pboPermaWeather = status.id;

		assert.equal(battle.field.weather, 'raindance', 'Weather field should still be rain');
		assert.equal(battle.field.effectiveWeather(), '', 'Effective weather suppressed by Air Lock');
	});

	it('should not restore when no permanent weather was set', () => {
		battle = common.createBattle({ formatid: FORMAT }, [
			[{ species: 'Blissey', ability: 'naturalcure', moves: ['raindance', 'softboiled'] }],
			[{ species: 'Blissey', ability: 'naturalcure', moves: ['softboiled'] }],
		]);
		battle.makeChoices('move raindance', 'move softboiled');
		assert.equal(battle.field.weather, 'raindance');

		for (let i = 0; i < 5; i++) {
			battle.makeChoices('move softboiled', 'move softboiled');
		}
		assert.equal(battle.field.weather, '', 'Weather should clear to none without permanent weather');
	});
});

describe('PBO Permanent Terrain', () => {
	afterEach(() => {
		battle.destroy();
	});

	it('should restore permanent terrain after temporary terrain expires', () => {
		battle = common.createBattle({ formatid: FORMAT }, [
			[{ species: 'Blissey', ability: 'naturalcure', moves: ['grassyterrain', 'softboiled'] }],
			[{ species: 'Blissey', ability: 'naturalcure', moves: ['softboiled'] }],
		]);
		const status = battle.dex.conditions.get('electricterrain');
		battle.field.terrain = status.id;
		battle.field.terrainState = battle.initEffectState({ id: status.id });
		battle.field.terrainState.duration = 0;
		battle.field.pboPermaTerrain = status.id;
		battle.singleEvent('FieldStart', status, battle.field.terrainState, battle.field, null, null);
		battle.eachEvent('TerrainChange', null);

		battle.makeChoices('move grassyterrain', 'move softboiled');
		assert.equal(battle.field.terrain, 'grassyterrain');

		for (let i = 0; i < 5; i++) {
			battle.makeChoices('move softboiled', 'move softboiled');
		}
		assert.equal(battle.field.terrain, 'electricterrain', 'Permanent electric terrain should restore');
	});

	it('should not restore when no permanent terrain was set', () => {
		battle = common.createBattle({ formatid: FORMAT }, [
			[{ species: 'Blissey', ability: 'naturalcure', moves: ['electricterrain', 'softboiled'] }],
			[{ species: 'Blissey', ability: 'naturalcure', moves: ['softboiled'] }],
		]);
		battle.makeChoices('move electricterrain', 'move softboiled');
		for (let i = 0; i < 5; i++) {
			battle.makeChoices('move softboiled', 'move softboiled');
		}
		assert.equal(battle.field.terrain, '', 'Terrain should clear without permanent terrain');
	});

	// A map's forced primal weather (Volcano's harsh sunlight) has no ability behind it. Restoring it after a
	// temporary weather ran out threw "Cannot read properties of null (reading 'name')" in its start handler and
	// ended the battle (tester report, 2026-11-25: a Drought Groudon on Volcano, every battle gone on turn 5).
	for (const [primal, temporary] of [['desolateland', 'raindance'], ['primordialsea', 'sunnyday'], ['deltastream', 'sandstorm']]) {
		it(`should restore forced ${primal} after temporary ${temporary} expires`, () => {
			battle = common.createBattle({ formatid: FORMAT }, [
				[{ species: 'Blissey', ability: 'naturalcure', moves: [temporary, 'softboiled'] }],
				[{ species: 'Blissey', ability: 'naturalcure', moves: ['softboiled'] }],
			]);
			const status = battle.dex.conditions.get(primal);
			battle.field.weather = status.id;
			battle.field.weatherState = battle.initEffectState({ id: status.id });
			battle.field.weatherState.duration = 0;
			battle.field.pboPermaWeather = status.id;
			battle.add('-weather', status.name);

			battle.makeChoices('move ' + temporary, 'move softboiled');
			assert.equal(battle.field.weather, temporary, 'The temporary weather should replace the forced one');

			for (let i = 0; i < 5; i++) {
				battle.makeChoices('move softboiled', 'move softboiled');
			}
			assert.equal(battle.field.weather, primal, 'The forced primal weather should be back');
			assert.false(battle.ended, 'The battle goes on');
			assert(battle.log.some(line => line === '|-weather|' + status.name), 'Its return is announced');
		});
	}
});
