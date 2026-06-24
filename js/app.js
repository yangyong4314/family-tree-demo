let currentPage = 'pageHome';
let currentSurname = null;
let currentFamily = null;
let currentMember = null;
let selectedParentId = null;

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

function navigateTo(pageId, title) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    document.getElementById('pageContainer').scrollTop = 0;
    currentPage = pageId;
    
    if (title) {
        document.getElementById('navTitle').textContent = title;
    }
    
    document.querySelectorAll('.tab-item').forEach(t => {
        t.classList.remove('active');
        if (t.dataset.page === pageId) {
            t.classList.add('active');
        }
    });
    
    if (pageId === 'pageHome') {
        document.getElementById('navTitle').textContent = '宗源智谱';
        document.querySelector('.tab-item[data-page="pageHome"]').classList.add('active');
    }
}

function initFamilyList() {
    const list = document.getElementById('familyList');
    list.innerHTML = familyData.map(f => `
        <div class="family-card" data-family-id="${f.id}">
            <div class="family-avatar">${f.surname}</div>
            <div class="family-info">
                <div class="family-name">${f.name}</div>
                <div class="family-meta">${f.memberCount}位成员 · ${f.generationCount}代 · ${f.desc}</div>
            </div>
            <div class="family-arrow">›</div>
        </div>
    `).join('');
    
    list.querySelectorAll('.family-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.familyId);
            openFamilyTree(id);
        });
    });
}

function searchSurname(surname) {
    if (!surname || !surnameData[surname]) {
        showToast('暂未收录该姓氏信息');
        return;
    }
    
    currentSurname = surname;
    const data = surnameData[surname];
    
    document.getElementById('surnameChar').textContent = data.char;
    document.getElementById('population').textContent = data.population;
    document.getElementById('ranking').textContent = data.ranking;
    document.getElementById('history').textContent = data.history;
    
    document.getElementById('originContent').innerHTML = data.origin.map(p => `<p>${p}</p>`).join('');
    
    document.getElementById('mapTimeline').innerHTML = data.migration.map(m => `
        <div class="timeline-item">
            <div class="timeline-dynasty">${m.dynasty}</div>
            <div class="timeline-place">📍 ${m.place}</div>
            <div class="timeline-desc">${m.desc}</div>
        </div>
    `).join('');
    
    document.getElementById('countyTags').innerHTML = [
        ...data.counties.map(c => `<span class="county-tag">${c}</span>`),
        ...data.halls.map(h => `<span class="county-tag" style="background:#FFF8E1;color:#D4A017;">${h}</span>`)
    ].join('');
    
    const sameFamilies = familyData.filter(f => f.surname === surname);
    const sameList = document.getElementById('sameSurnameFamilies');
    sameList.innerHTML = sameFamilies.map(f => `
        <div class="family-card" data-family-id="${f.id}">
            <div class="family-avatar">${f.surname}</div>
            <div class="family-info">
                <div class="family-name">${f.name}</div>
                <div class="family-meta">${f.memberCount}位成员 · ${f.desc}</div>
            </div>
            <div class="family-arrow">›</div>
        </div>
    `).join('');
    
    sameList.querySelectorAll('.family-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.familyId);
            openFamilyTree(id);
        });
    });
    
    navigateTo('pageSurnameResult', surname + '姓溯源');
}

function openFamilyTree(familyId) {
    const family = familyData.find(f => f.id === familyId);
    if (!family) return;
    
    currentFamily = family;
    document.getElementById('treeFamilyName').textContent = family.name;
    document.getElementById('treeFamilyDesc').textContent = family.desc;
    
    renderTree(family.tree);
    navigateTo('pageFamilyTree', '家族树');
}

function renderTree(rootNode) {
    const container = document.getElementById('treeContainer');
    container.innerHTML = `<div class="tree">${renderTreeNode(rootNode)}</div>`;
    
    container.querySelectorAll('.member-node').forEach(node => {
        node.addEventListener('click', () => {
            const memberId = node.dataset.memberId;
            openMemberDetail(findMemberById(currentFamily.tree, memberId));
        });
    });
}

function renderTreeNode(member) {
    if (!member) return '';
    
    let avatarClass = `member-avatar ${member.gender}`;
    if (member.deceased) avatarClass = 'member-avatar deceased';
    if (member.isSelf) avatarClass += ' self';
    
    let html = `
        <div class="tree-node">
            <div class="spouse-container">
                <div class="member-node" data-member-id="${member.id}">
                    <div class="${avatarClass}">${member.name.charAt(0)}</div>
                    <div class="member-name">${member.name}</div>
                    ${member.generation ? `<div class="member-gen">${member.generation}字辈</div>` : ''}
                </div>
    `;
    
    if (member.spouse) {
        const spouse = member.spouse;
        let spouseAvatarClass = `member-avatar ${spouse.gender}`;
        if (spouse.deceased) spouseAvatarClass = 'member-avatar deceased';
        
        html += `
                <div class="spouse-line"></div>
                <div class="member-node" data-member-id="${spouse.id}">
                    <div class="${spouseAvatarClass}">${spouse.name.charAt(0)}</div>
                    <div class="member-name">${spouse.name}</div>
                </div>
        `;
    }
    
    html += `</div>`;
    
    if (member.children && member.children.length > 0) {
        html += `<div class="tree-children">`;
        member.children.forEach(child => {
            html += `<div class="tree-child">${renderTreeNode(child)}</div>`;
        });
        html += `</div>`;
    }
    
    html += `</div>`;
    return html;
}

function findMemberById(node, id) {
    if (!node) return null;
    if (node.id === id) return node;
    if (node.spouse && node.spouse.id === id) return node.spouse;
    if (node.children) {
        for (const child of node.children) {
            const found = findMemberById(child, id);
            if (found) return found;
        }
    }
    return null;
}

function openMemberDetail(member) {
    if (!member) return;
    currentMember = member;
    
    let avatarClass = `profile-avatar ${member.gender}`;
    if (member.deceased) avatarClass = 'profile-avatar';
    
    let profileHtml = `
        <div class="${avatarClass}">${member.name.charAt(0)}</div>
        <div class="profile-name">${member.name}</div>
    `;
    if (member.generation) {
        profileHtml += `<div class="profile-generation">${member.generation}字辈 · 第${member.generationNum}代</div>`;
    }
    document.getElementById('memberProfile').innerHTML = profileHtml;
    
    const infoItems = [];
    if (member.gender) {
        infoItems.push({ label: '性别', value: member.gender === 'male' ? '男' : '女' });
    }
    if (member.birth) {
        infoItems.push({ label: '出生日期', value: member.birth });
    }
    if (member.deceased && member.death) {
        infoItems.push({ label: '逝世日期', value: member.death });
    }
    if (member.isSelf) {
        infoItems.push({ label: '关系', value: '本人' });
    }
    
    document.getElementById('memberInfo').innerHTML = infoItems.map(i => `
        <div class="info-item">
            <div class="info-label">${i.label}</div>
            <div class="info-value">${i.value}</div>
        </div>
    `).join('');
    
    const memorialSection = document.getElementById('memorialSection');
    if (member.deceased) {
        memorialSection.style.display = 'block';
        let memorialHtml = '';
        if (member.death) {
            memorialHtml += `<p>🕯️ 逝世日期：${member.death}</p>`;
        }
        if (member.tombLocation) {
            memorialHtml += `<p>📍 安息之地：${member.tombLocation}</p>`;
        } else {
            memorialHtml += `<p>📍 安息之地：暂未记录</p>`;
        }
        document.getElementById('memorialInfo').innerHTML = memorialHtml;
    } else {
        memorialSection.style.display = 'none';
    }
    
    navigateTo('pageMemberDetail', '成员详情');
}

function showAddMemberForm(parentId) {
    selectedParentId = parentId;
    document.getElementById('memberName').value = '';
    document.getElementById('memberBirthday').value = '';
    document.getElementById('memberDeceased').checked = false;
    document.querySelectorAll('.deceased-only').forEach(el => el.style.display = 'none');
    navigateTo('pageAddMember', '添加成员');
}

function initSearchClan(surname) {
    document.getElementById('clanSurname').value = surname || '';
    document.getElementById('clanGeneration').value = '';
    document.getElementById('clanRegion').value = '';
    document.getElementById('clanResults').innerHTML = '';
    navigateTo('pageSearchClan', '查找宗亲');
}

function performClanSearch() {
    const surname = document.getElementById('clanSurname').value.trim();
    if (!surname) {
        showToast('请输入姓氏');
        return;
    }
    
    const results = clanSearchResults.filter(r => r.surname === surname || !surname);
    const container = document.getElementById('clanResults');
    
    if (results.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#999;padding:30px;">暂无匹配的家族</p>';
        return;
    }
    
    container.innerHTML = results.map(r => `
        <div class="clan-card" data-family-name="${r.name}">
            <div class="clan-avatar">${r.surname}</div>
            <div class="clan-info">
                <div class="clan-name">
                    ${r.name}
                    ${r.generationMatch ? '<span style="color:#8B0000;font-size:11px;margin-left:5px;">✓ 字辈匹配</span>' : ''}
                </div>
                <div class="clan-meta">${r.members}位成员 · ${r.region}</div>
            </div>
            <button class="apply-btn" data-family="${r.name}">申请加入</button>
        </div>
    `).join('');
    
    container.querySelectorAll('.apply-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const familyName = btn.dataset.family;
            openApplyForm(familyName);
        });
    });
}

function openApplyForm(familyName) {
    document.getElementById('applyFamilyTitle').textContent = '申请加入 - ' + familyName;
    document.getElementById('applyName').value = '';
    document.getElementById('applyGeneration').value = '';
    document.getElementById('applyRelation').value = '';
    document.getElementById('applyPhone').value = '';
    document.getElementById('applyFamilyTitle').dataset.familyName = familyName;
    navigateTo('pageApplyJoin', '申请加入');
}

function submitApply() {
    const name = document.getElementById('applyName').value.trim();
    const relation = document.getElementById('applyRelation').value.trim();
    
    if (!name) {
        showToast('请输入姓名');
        return;
    }
    if (!relation) {
        showToast('请填写关系说明');
        return;
    }
    
    showSuccess('申请提交成功', '您的入族申请已提交，家族管理员将在3个工作日内审核');
}

function showSuccess(title, msg) {
    document.getElementById('successTitle').textContent = title;
    document.getElementById('successMsg').textContent = msg;
    navigateTo('pageSuccess', '成功');
}

function renderMemorial(tab) {
    const content = document.getElementById('memorialContent');
    
    if (tab === 'ancestors') {
        content.innerHTML = memorialData.ancestors.map(a => `
            <div class="ancestor-card">
                <div class="ancestor-avatar">${a.photo}</div>
                <div class="ancestor-info">
                    <div class="ancestor-name">${a.name}</div>
                    <div class="ancestor-dates">${a.birth} - ${a.death}</div>
                    <div class="ancestor-location">📍 ${a.location}</div>
                </div>
                <button class="worship-btn" onclick="showToast('已献上心香一瓣 🕯️')">祭拜</button>
            </div>
        `).join('');
    } else {
        content.innerHTML = memorialData.upcoming.map(u => {
            const date = new Date(u.date);
            const month = date.getMonth() + 1;
            const day = date.getDate();
            return `
                <div class="upcoming-card">
                    <div class="upcoming-date">
                        <div class="upcoming-day">${day}</div>
                        <div class="upcoming-month">${month}月</div>
                    </div>
                    <div class="upcoming-info">
                        <div class="upcoming-title">${u.title}</div>
                        <div class="upcoming-desc">${u.desc}</div>
                    </div>
                </div>
            `;
        }).join('');
    }
}

function renderBirthdayReminders() {
    const list = document.getElementById('reminderList');
    list.innerHTML = birthdayReminders.map(r => {
        let dayText;
        if (r.days < 0) {
            dayText = `已过${-r.days}天`;
        } else if (r.days === 0) {
            dayText = '今天🎂';
        } else if (r.days <= 7) {
            dayText = `还有${r.days}天`;
        } else {
            dayText = `${r.days}天后`;
        }
        
        let daysStyle = r.days <= 7 ? 'color:#FF6B6B;font-weight:700;' : 'color:#999;';
        
        return `
            <div class="reminder-card">
                <div class="reminder-avatar">${r.name.charAt(0)}</div>
                <div class="reminder-info">
                    <div class="reminder-name">${r.name} <span style="font-size:12px;color:#999;font-weight:normal;">（${r.relation}）</span></div>
                    <div class="reminder-birthday">🎂 ${r.birthday}</div>
                </div>
                <div class="reminder-days" style="${daysStyle}">${dayText}</div>
            </div>
        `;
    }).join('');
}

function initEvents() {
    document.getElementById('searchBtn').addEventListener('click', () => {
        const surname = document.getElementById('surnameSearch').value.trim();
        searchSurname(surname);
    });
    
    document.getElementById('surnameSearch').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchSurname(e.target.value.trim());
        }
    });
    
    document.querySelectorAll('.surname-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            document.getElementById('surnameSearch').value = tag.dataset.surname;
            searchSurname(tag.dataset.surname);
        });
    });
    
    document.querySelectorAll('.culture-card').forEach(card => {
        card.addEventListener('click', () => {
            const surname = card.dataset.surname;
            document.getElementById('surnameSearch').value = surname;
            searchSurname(surname);
        });
    });
    
    document.querySelectorAll('.action-card').forEach(card => {
        card.addEventListener('click', () => {
            const action = card.dataset.action;
            switch(action) {
                case 'myFamily':
                    openFamilyTree(1);
                    break;
                case 'memorial':
                    navigateTo('pageMemorial', '祭祀纪念');
                    renderMemorial('ancestors');
                    break;
                case 'reminder':
                    navigateTo('pageReminder', '生日提醒');
                    renderBirthdayReminders();
                    break;
                case 'create':
                    navigateTo('pageCreateFamily', '创建家族');
                    break;
            }
        });
    });
    
    document.getElementById('findClanBtn').addEventListener('click', () => {
        initSearchClan(currentSurname);
    });
    
    document.getElementById('addMemberBtn').addEventListener('click', () => {
        showAddMemberForm();
    });
    
    document.getElementById('editMemberBtn').addEventListener('click', () => {
        showToast('编辑功能演示中...');
    });
    
    document.getElementById('addChildBtn').addEventListener('click', () => {
        showAddMemberForm(currentMember ? currentMember.id : null);
    });
    
    document.getElementById('navigateTombBtn').addEventListener('click', () => {
        showToast('正在打开地图导航...');
    });
    
    document.getElementById('memberDeceased').addEventListener('change', (e) => {
        const isChecked = e.target.checked;
        document.querySelectorAll('.deceased-only').forEach(el => {
            el.style.display = isChecked ? 'block' : 'none';
        });
    });
    
    document.getElementById('pickLocationBtn').addEventListener('click', () => {
        document.getElementById('tombLocation').value = '湖南省长沙市岳麓区莲花镇（模拟定位）';
        showToast('位置已选择');
    });
    
    document.getElementById('photoUpload').addEventListener('click', () => {
        showToast('照片上传功能演示中...');
    });
    
    document.getElementById('cancelAddBtn').addEventListener('click', () => {
        history.back();
    });
    
    document.getElementById('confirmAddBtn').addEventListener('click', () => {
        const name = document.getElementById('memberName').value.trim();
        if (!name) {
            showToast('请输入姓名');
            return;
        }
        showToast('成员添加成功！');
        setTimeout(() => {
            if (currentFamily) {
                openFamilyTree(currentFamily.id);
            } else {
                navigateTo('pageHome');
            }
        }, 1000);
    });
    
    document.getElementById('searchClanBtn').addEventListener('click', performClanSearch);
    
    document.getElementById('cancelApplyBtn').addEventListener('click', () => {
        history.back();
    });
    
    document.getElementById('submitApplyBtn').addEventListener('click', submitApply);
    
    document.querySelectorAll('.mem-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.mem-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderMemorial(tab.dataset.tab);
        });
    });
    
    document.getElementById('createFamilyBtn').addEventListener('click', () => {
        const name = document.getElementById('familyName').value.trim();
        const surname = document.getElementById('familySurname').value.trim();
        if (!name || !surname) {
            showToast('请填写家族名称和姓氏');
            return;
        }
        showSuccess('家族创建成功', '您已成为家族管理员，可以邀请家人加入共同完善家谱');
    });
    
    document.getElementById('successBackBtn').addEventListener('click', () => {
        navigateTo('pageHome');
    });
    
    document.querySelectorAll('.tab-item').forEach(tab => {
        tab.addEventListener('click', () => {
            const pageId = tab.dataset.page;
            if (pageId === 'pageFamilyTree' && !currentFamily) {
                openFamilyTree(1);
            } else if (pageId === 'pageMemorial') {
                navigateTo(pageId, '祭祀纪念');
                renderMemorial('ancestors');
            } else if (pageId === 'pageReminder') {
                navigateTo(pageId, '生日提醒');
                renderBirthdayReminders();
            } else {
                navigateTo(pageId);
            }
        });
    });
    
    let searchTimeout;
    document.getElementById('surnameSearch').addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
    });
}

function historyBack() {
    const pageHistory = ['pageHome'];
    return function(page) {
        if (page) {
            const idx = pageHistory.indexOf(page);
            if (idx > -1) pageHistory.splice(idx + 1);
            else pageHistory.push(page);
        } else {
            if (pageHistory.length > 1) {
                pageHistory.pop();
                navigateTo(pageHistory[pageHistory.length - 1]);
            }
        }
    };
}

window.history.back = function() {
    navigateTo('pageHome');
};

document.addEventListener('DOMContentLoaded', () => {
    initFamilyList();
    initEvents();
    renderBirthdayReminders();
});
