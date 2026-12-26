'use strict';

const assert = require('./../../assert');
const common = require('./../../common');
const { Dex } = require('./../../../dist/sim');

describe('PBO Gigantamax weight', () => {
	it('gives every form without a weight its base species\' weight', () => {
		const dex = Dex.mod('pbo');
		assert.equal(dex.species.get('snorlaxgmax').weighthg, 4600);
		assert.equal(dex.species.get('laprasgmax').weighthg, 2200);
		assert.equal(dex.species.get('snorlaxgmax').id, 'snorlaxgmax');
		for (const species of dex.species.all()) {
			if (species.num <= 0 || !species.forme.includes('Gmax')) continue;
			assert(species.weighthg > 0, `${species.name} weighs nothing`);
			assert.equal(species.weighthg, dex.species.get(species.baseSpecies).weighthg, species.name);
		}
	});

	it('hits Snorlax-Gmax with Low Kick as hard as Snorlax', () => {
		const powers = ['Snorlax', 'Snorlax-Gmax'].map(species => {
			const battle = common.createBattle({ formatid: 'gen9pbonpcnationaldex' }, [
				[{ species: 'Machop', ability: 'guts', moves: ['lowkick'] }],
				[{ species, ability: 'immunity', moves: ['splash'] }],
			]);
			try {
				const move = battle.dex.moves.get('lowkick');
				return move.basePowerCallback.call(battle, battle.p1.active[0], battle.p2.active[0], move);
			} finally {
				battle.destroy();
			}
		});
		assert.deepEqual(powers, [120, 120]);
	});
});
