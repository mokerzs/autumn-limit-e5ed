document.addEventListener('DOMContentLoaded', function() {
    initMenuToggle();
    initSwitchToggle();
});

function initMenuToggle() {
    const subMenuTitles = document.querySelectorAll('.el-sub-menu__title');
    
    subMenuTitles.forEach(title => {
        title.addEventListener('click', function() {
            const subMenu = this.parentElement;
            const subMenuList = subMenu.querySelector('.el-menu--inline');
            const arrow = this.querySelector('.el-sub-menu__icon-arrow');
            
            subMenu.classList.toggle('is-opened');
            
            if (subMenuList) {
                if (subMenu.classList.contains('is-opened')) {
                    subMenuList.style.display = 'block';
                    if (arrow) {
                        arrow.style.transform = 'rotateZ(180deg)';
                    }
                } else {
                    subMenuList.style.display = 'none';
                    if (arrow) {
                        arrow.style.transform = 'rotateZ(0deg)';
                    }
                }
            }
        });
    });
    
    const activeSubMenu = document.querySelector('.el-sub-menu.is-active');
    if (activeSubMenu) {
        const subMenuList = activeSubMenu.querySelector('.el-menu--inline');
        if (subMenuList) {
            subMenuList.style.display = 'block';
        }
    }
}

function initSwitchToggle() {
    const switchCore = document.querySelector('.el-switch__core');
    
    if (switchCore) {
        switchCore.addEventListener('click', function() {
            const action = this.querySelector('.el-switch__action');
            
            if (action) {
                if (action.style.inset === '1px 1px 1px 21px') {
                    action.style.inset = '1px 21px 1px 1px';
                    this.style.backgroundColor = 'rgb(220, 223, 230)';
                    this.style.borderColor = 'rgb(220, 223, 230)';
                } else {
                    action.style.inset = '1px 1px 1px 21px';
                    this.style.backgroundColor = 'rgb(64, 158, 255)';
                    this.style.borderColor = 'rgb(64, 158, 255)';
                }
            }
        });
    }
}
