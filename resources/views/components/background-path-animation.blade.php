{{-- resources/views/components/background-path-animation.blade.php --}}
<div 
    x-data="{
        scrollProgress: 0,
        init() {
            const updateProgress = () => {
                const rect = this.$el.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
                this.scrollProgress = Math.min(1, Math.max(0, progress));
            };
            window.addEventListener('scroll', updateProgress, { passive: true });
            window.addEventListener('resize', updateProgress, { passive: true });
            updateProgress();
        }
    }"
    class="absolute inset-0 pointer-events-none overflow-hidden opacity-70 dark:opacity-50 flex items-center justify-between px-8 sm:px-16 z-0"
>
    {{-- Hello Badge --}}
    <div class="flex items-center space-x-2.5 bg-white/80 dark:bg-[#2e2f2c]/80 backdrop-blur-md border border-[#aabdd2]/40 dark:border-[#6a6c6a] rounded-xl px-3.5 py-2 shadow-sm">
        <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
    </div>

    {{-- Minimal Path SVG --}}
    <div class="absolute inset-0 flex items-center justify-center pointer-events-none px-20">
        <svg class="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 800 120">
            <path 
                d="M 40,60 Q 240,10 400,60 T 760,60" 
                fill="none" 
                stroke="currentColor" 
                class="text-[#aabdd2]/40 dark:text-[#6a6c6a]/50" 
                stroke-width="2" 
                stroke-dasharray="4 4"
            />
            <path 
                d="M 40,60 Q 240,10 400,60 T 760,60" 
                fill="none" 
                stroke="#8da5c0" 
                stroke-width="3" 
                stroke-linecap="round"
                :style="'stroke-dasharray: 1000; stroke-dashoffset: ' + (1000 - (scrollProgress * 1000)) + ';'"
                style="transition: stroke-dashoffset 0.1s ease-out;"
            />
        </svg>
    </div>

    {{-- Destination House Badge --}}
    <div class="flex items-center space-x-2.5 bg-white/80 dark:bg-[#2e2f2c]/80 backdrop-blur-md border border-[#aabdd2]/40 dark:border-[#6a6c6a] rounded-xl px-3.5 py-2 shadow-sm">
        <div class="relative flex items-center justify-center w-7 h-7 rounded-lg bg-[#dae4ee] dark:bg-[#2e2f2c] border border-[#aabdd2] dark:border-[#6a6c6a]">
            <div class="absolute inset-0 rounded-lg bg-[#8da5c0] animate-ping opacity-25"></div>
            <svg class="w-3.5 h-3.5 text-[#2e2f2c] dark:text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
        </div>
     </div>
</div>
