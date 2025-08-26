function changeVideo(url, title) {
    const mainVideo = document.getElementById('main-video');
    const mainVideoTitle = document.getElementById('main-video-title');

    mainVideo.src = url;
    mainVideoTitle.textContent = title;
}
