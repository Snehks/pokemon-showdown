'use strict';

const assert = require('./../../assert');
const common = require('./../../common');
const { Dex } = require('./../../../dist/sim');

describe('PBO Christmas 2026', () => {
	const bases = [
		'keldeoresolute', 'kyurem', 'baxcalibur', 'avalugg', 'braviaryhisui',
		'garganacl', 'keldeo', 'entei', 'sneasler', 'conkeldurr',
		'chienpao', 'alcremie', 'xatu', 'eiscue', 'hoopaunbound',
		'hoopa', 'maushold', 'slurpuff', 'eiscuenoice',
		'excadrill', 'bronzong', 'basculegion', 'tinkaton',
	];
	for (const id of bases) {
		it(`${id}c5 has the base form's battle data`, () => {
			const dex = Dex.mod('pbo');
			const base = dex.species.get(id);
			const form = dex.species.get(id + 'c5');
			assert(form.exists);
			assert.equal(form.id, id + 'c5');
			assert.deepEqual(form.baseStats, base.baseStats);
			assert.deepEqual(form.types, base.types);
			assert.deepEqual(form.abilities, base.abilities);
		});
	}

	for (const suffix of ['', '-C5']) {
		it(`Eiscue${suffix} blocks one physical hit and regains the same form in snow`, () => {
			const battle = common.createBattle({ formatid: 'gen9pbonpcnationaldex' }, [
				[{ species: 'Eiscue' + suffix, ability: 'iceface', moves: ['splash', 'snowscape'] }],
				[{ species: 'Chansey', ability: 'naturalcure', moves: ['tackle', 'splash'] }],
			]);
			try {
				const penguin = battle.p1.active[0];
				battle.makeChoices('move splash', 'move tackle');
				assert.equal(penguin.hp, penguin.maxhp);
				assert.equal(penguin.species.name, 'Eiscue-Noice' + suffix);
				battle.makeChoices('move splash', 'move tackle');
				assert(penguin.hp < penguin.maxhp);
				battle.makeChoices('move snowscape', 'move splash');
				assert.equal(penguin.species.name, 'Eiscue' + suffix);
			} finally {
				battle.destroy();
			}
		});
	}
});
