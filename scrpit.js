window.onload = () => {
    document.querySelectorAll(".bar-fill").forEach(bar => {
        bar.style.width = bar.dataset.fill;
    });
};