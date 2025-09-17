    function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const bodyContainer = document.querySelector('.body-container');
    sidebar.classList.toggle('collapsed');
    bodyContainer.classList.toggle('collapsed');
    }