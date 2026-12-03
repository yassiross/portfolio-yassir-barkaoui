$(document).ready(function () {
    $('#menu').on('click', function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    $(window).on('scroll load', function () {
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');
        $('#scroll-top').toggleClass('active', window.scrollY > 60);
    });
});

document.addEventListener('visibilitychange', function () {
    document.title = document.visibilityState === 'visible'
        ? 'Projects | Yassir Barkaoui'
        : 'Come Back To Portfolio';
});

function getProjects() {
    return fetch('./projects.json').then(function (response) {
        if (!response.ok) throw new Error('Unable to load projects.');
        return response.json();
    });
}

function showProjects(projects) {
    const projectsContainer = document.querySelector('.work .box-container');
    const projectsHTML = projects.map(function (project) {
        return `
        <div class="grid-item ${project.category}">
          <article class="box">
            <div class="content">
              <div class="tag"><h2>${project.name}</h2></div>
              <div class="desc"><p>${project.desc}</p></div>
            </div>
          </article>
        </div>`;
    }).join('');
    projectsContainer.innerHTML = projectsHTML;

    const $grid = $('.box-container').isotope({
        itemSelector: '.grid-item',
        layoutMode: 'fitRows'
    });

    $('.button-group').on('click', 'button', function () {
        $('.button-group .is-checked').removeClass('is-checked');
        $(this).addClass('is-checked');
        $grid.isotope({ filter: $(this).attr('data-filter') });
    });
}

getProjects().then(showProjects).catch(function (error) {
    console.error('Projects error:', error);
});