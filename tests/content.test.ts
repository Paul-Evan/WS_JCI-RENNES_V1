import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createContentRepository, validateContent } from '../src/content/repository';
import { demoContent } from '../src/content/demo';
import { staticPaths } from '../src/config/routes';
import { navigation, congressNavigation } from '../src/content/navigation';
import { validateHelloAssoUrl } from '../src/utils/helloasso';
test('relations cohérentes et identifiants uniques pour toutes les démonstrations', () => {
  assert.deepEqual(validateContent(demoContent), []);
});
test('aucun brouillon, archive ou exemple ne traverse le filtre de publication', () => {
  const source = structuredClone(demoContent);
  source.actions[0].demo = false;
  source.actions[0].status = 'draft';
  source.actions[1].demo = false;
  source.actions[1].status = 'archived';
  const repository = createContentRepository(false, source);
  assert.equal(Object.values(repository.data).flat().length, 0);
  assert.equal(repository.find('actions', source.actions[0].slug), undefined);
});
test('détection de références invalides et doublons', () => {
  const source = structuredClone(demoContent);
  source.actions[0].eventIds.push('inexistant');
  source.actions.push(structuredClone(source.actions[0]));
  source.articles[0].authorId = 'inconnu';
  const errors = validateContent(source);
  assert.ok(errors.some((x) => x.includes('Identifiant dupliqué')));
  assert.ok(errors.some((x) => x.includes('Slug dupliqué')));
  assert.ok(errors.some((x) => x.includes('Référence invalide')));
  assert.ok(errors.some((x) => x.includes('Auteur invalide')));
});
test('les destinations institutionnelles sont centralisées et existantes', () => {
  for (const n of [...navigation, ...congressNavigation])
    assert.ok(staticPaths.includes(n.to), n.to);
  for (const p of ['/contact', '/nous-rejoindre', '/evenements'])
    assert.ok(staticPaths.includes(p));
});
test('HelloAsso refuse les origines, protocoles et chemins non autorisés', () => {
  const campaign = 'https://www.helloasso.com/associations/exemple/evenements/demo';
  assert.equal(validateHelloAssoUrl(campaign), campaign);
  assert.equal(validateHelloAssoUrl(campaign + '/widget', true), campaign + '/widget');
  for (const url of [
    'javascript:alert(1)',
    'http://www.helloasso.com/associations/exemple/evenements/demo',
    'https://helloasso.com.evil.test/associations/exemple/evenements/demo',
    'https://evil.test',
    'https://user@www.helloasso.com/associations/exemple/evenements/demo',
    'https://www.helloasso.com:444/associations/exemple/evenements/demo',
    'https://www.helloasso.com/redirect',
  ])
    assert.equal(validateHelloAssoUrl(url), undefined);
  assert.equal(validateHelloAssoUrl(campaign, true), undefined);
  assert.equal(validateHelloAssoUrl(campaign + '/widget'), undefined);
});
