/* 角色是虚构人物，声优是真实表演者，两种百科分别保存和展示。 */
function characterCards(characters) {
  return '<div class="character-grid">' + characters.map(function(c) {
    return '<a class="character-card" href="character.html?id=' + encodeURIComponent(c.id) +
      '">' + (c.image ? '<img src="' + esc(c.image.src) + '" alt="' + esc(c.name) +
        '" loading="lazy">' : '<span class="character-placeholder"></span>') + '<div><h3>' +
      esc(c.name) + '</h3><p>' + esc(c.role) + '</p></div></a>';
  }).join('') + '</div>';
}

function renderCharacter() {
  const c = find('characters', currentId);
  if (!c) return missing();
  const g = find('groups', c.groupId);
  const person = find('people', c.personId);
  theme(g);
  setTitle(c.name + ' · 角色百科');
  main.innerHTML = crumbs(g, '角色百科') +
    '<section class="detail-hero has-picture"><div><h1>' + esc(c.name) + '</h1><p class="lead">' +
    esc(c.reading || '') + '</p><p>' + link('group', g) + ' · ' + esc(c.role) + '</p><p>对应声优：' +
    link('person', person) + '</p></div>' + picture(c, 'character-picture') + '</section>' +
    '<div class="two-column"><section><h2>角色介绍</h2><p>' + esc(c.bio) + '</p>' +
    '</section><section><h2>角色资料</h2>' + facts([
      ['学校', c.school],
      ['生日', c.birthday],
      ['身高', c.height],
      ['团内担当', c.role]
    ]) + '</section></div>' +
    '<section><h2>对应声优</h2><div class="character-voice">' + picture(person, 'voice-picture') +
    '<div><h3>' + link('person', person) + '</h3><p>为 ' + esc(c.name) +
    ' 配音。</p><a class="button" href="person.html?id=' + encodeURIComponent(c.personId) +
    '">查看声优百科</a></div></div></section>' +
    '<section><h2>同团角色</h2>' + characterCards(DB.characters.filter(function(other) {
      return other.groupId === c.groupId && other.id !== c.id;
    })) + '</section>' + sourceList(c.sources);
}
