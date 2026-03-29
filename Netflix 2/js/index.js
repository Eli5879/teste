document.addEventListener('DOMContentLoaded', () => {
    const profiles = document.querySelectorAll('.profile');

    profiles.forEach(profile => {
        profile.addEventListener('click', (event) => {
            const name = profile.dataset.name;
            const image = profile.dataset.image;

            if (name && image) {
                localStorage.setItem('perfilAtivoNome', name);
                localStorage.setItem('perfilAtivoImagem', image);
            }
        });
    });
});