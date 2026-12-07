@props([
    'text' => 'Find your perfect student home.',
    'duration' => 4000,
])

@php
    $words = explode(' ', trim($text));
    $totalWords = count($words);
@endphp

@once
    {{-- Walking Person Animation CSS Keyframes & Font Force --}}
    <style>
        .walking-heading-title, .walking-heading-title span {
            font-family: 'Playfair Display', serif !important;
        }
        @keyframes walkLegLeft {
            0%, 100% { transform: rotate(-25deg); }
            50% { transform: rotate(25deg); }
        }
        @keyframes walkLegRight {
            0%, 100% { transform: rotate(25deg); }
            50% { transform: rotate(-25deg); }
        }
        @keyframes walkArmLeft {
            0%, 100% { transform: rotate(20deg); }
            50% { transform: rotate(-20deg); }
        }
        @keyframes walkArmRight {
            0%, 100% { transform: rotate(-20deg); }
            50% { transform: rotate(20deg); }
        }
        .animate-leg-left { animation: walkLegLeft 0.5s infinite ease-in-out; transform-origin: top center; }
        .animate-leg-right { animation: walkLegRight 0.5s infinite ease-in-out; transform-origin: top center; }
        .animate-arm-left { animation: walkArmLeft 0.5s infinite ease-in-out; transform-origin: top center; }
        .animate-arm-right { animation: walkArmRight 0.5s infinite ease-in-out; transform-origin: top center; }
    </style>
@endonce

<div
    x-data="{
        progress: 0,
        isPlaying: false,
        hasEntered: false,
        init() {
            this.startAnimation();
        },
        startAnimation() {
            this.progress = 0;
            this.hasEntered = false;
            this.isPlaying = true;
            let startTime = null;
            let duration = {{ $duration }};
            
            const step = (timestamp) => {
                if (!startTime) startTime = timestamp;
                let elapsed = timestamp - startTime;
                this.progress = Math.min(100, (elapsed / duration) * 100);
                
                if (this.progress >= 98) {
                    this.hasEntered = true;
                    this.isPlaying = false;
                } else {
                    requestAnimationFrame(step);
                }
            };
            requestAnimationFrame(step);
        }
    }"
    {{ $attributes->merge(['class' => 'relative w-full h-40 sm:h-32 lg:h-24 px-8 py-6 flex items-center shadow-inner overflow-hidden']) }}
>
    {{-- Heading text revealing progressively strictly behind the walking person --}}
    <h1 class="walking-heading-title text-3xl sm:text-5xl font-serif font-extrabold tracking-tight text-white flex items-center flex-wrap gap-x-3 pr-28">
        @foreach($words as $index => $word)
            @php
                $threshold = min(96, round((($index + 1) / max(1, $totalWords)) * 90));
                if ($index === $totalWords - 1) {
                    $threshold = 96;
                }
            @endphp
            <span x-show="progress >= {{ $threshold }}" x-transition.opacity.duration.100ms>{{ $word }}</span>
        @endforeach
    </h1>

    {{-- Moving Person acting as the Synchronized Typing Cursor --}}
    <div class="absolute bottom-12 sm:bottom-8 lg:bottom-4 pointer-events-none transition-all duration-75 ease-linear z-30"
            :style="`left: calc(32px + (${Math.min(65, Math.max(0, progress / 100 * 65))}%) );`"
            x-show="progress > 0 && !hasEntered">
        <div class="relative w-6 h-10 flex flex-col items-center -translate-x-1/2">
            <div class="w-2.5 h-2.5 rounded-full bg-[#cad8e5] border border-[#2e2f2c]"></div>
            <div class="w-3 h-4 bg-[#8da5c0] rounded-sm relative -mt-0.5 shadow-md">
                <div class="absolute -left-1 top-0.5 w-0.5 h-3 bg-[#8da5c0] rounded-full animate-arm-left"></div>
                <div class="absolute -right-1 top-0.5 w-0.5 h-3 bg-[#8da5c0] rounded-full animate-arm-right"></div>
            </div>
            <div class="flex space-x-0.5 -mt-0.5">
                <div class="w-1 h-3 bg-white rounded-full animate-leg-left"></div>
                <div class="w-1 h-3 bg-white rounded-full animate-leg-right"></div>
            </div>
        </div>
    </div>

    {{-- Detailed Professional House SVG at the End of the Heading Line --}}
    <div class="absolute right-6 top-1/2 -translate-y-1/2 flex items-center">
        <div class="relative w-20 h-20 transition-all duration-500 transform"
                :class="hasEntered ? 'scale-105' : ''">
            <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-xl" xmlns="http://www.w3.org/2000/svg">
                <!-- Chimney -->
                <rect x="70" y="20" width="10" height="18" fill="#5a5c5a" />
                <!-- Roof -->
                <polygon points="50,10 95,40 5,40" fill="#4a4c4a" />
                <polygon points="50,10 55,40 5,40" fill="#3a3c3a" />
                <!-- House Body -->
                <rect x="15" y="40" width="70" height="50" fill="#d0d8e2" rx="2" />
                <rect x="15" y="40" width="35" height="50" fill="#c0c8d2" rx="2" />
                <!-- Windows -->
                <rect x="25" y="50" width="16" height="18" fill="#2e2f2c" rx="2" />
                <rect x="27" y="52" width="12" height="14" :fill="hasEntered ? '#ffeb3b' : '#8da5c0'" class="transition-colors duration-500" rx="1" />
                
                <rect x="59" y="50" width="16" height="18" fill="#2e2f2c" rx="2" />
                <rect x="61" y="52" width="12" height="14" :fill="hasEntered ? '#ffeb3b' : '#8da5c0'" class="transition-colors duration-500" rx="1" />
                <!-- Door -->
                <rect x="42" y="65" width="16" height="25" fill="#2e2f2c" rx="2" />
                <circle cx="54" cy="78" r="1.5" fill="#ffd54f" />
            </svg>
        </div>
    </div>
</div>
