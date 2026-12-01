const MS = 300;

function loopAnimation(container, loop) {
    const frames = container.querySelectorAll('.frame');
    let current = 0;
    let timer = null;

    frames[0].style.visibility = 'visible';

    function show(n){
        frames[current].style.visibility = 'hidden';
        current = n;
        frames[current].style.visibility = 'visible';
    }

    function counting(){
        let next = current + 1;
        if(next >= frames.length){
            if(!loop){
                pause();
                return;
            }
            next = 0;
        }
        show(next);
    }

    function play(){
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        
        if(timer === null){
            timer = setInterval(counting, MS);
        }
    }

    function pause() {
        clearInterval(timer);
        timer = null;
    }

    function end(){
        return current === frames.length - 1;
    }

    return {
        play: play,
        pause: pause,
        show: show,
        end: end
    }
}

document.addEventListener('keydown', function(e){
    if (e.key === 'ArrowRight'){
        const next = document.querySelector('link[rel="next"]');
        if(next) window.location.href = next.href;
    }

    if(e.key === 'ArrowLeft'){
        const prev = document.querySelector('link[rel="prev"]');
        if(prev) window.location.href = prev.href;
    }
})