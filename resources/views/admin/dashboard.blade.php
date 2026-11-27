{{-- resources/views/admin/dashboard.blade.php --}}
<x-app-layout>
    <x-slot name="header">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
                <h2 class="text-xl font-bold tracking-tight text-[#2e2f2c] dark:text-white">Admin Command Center &amp; Analytics</h2>
                <p class="text-xs text-[#6a6c6a] dark:text-[#cad8e5]">
                    Secure real-time analytics, user growth distribution, and payment revenue trends.
                </p>
            </div>
            <div class="flex items-center gap-2 flex-wrap">
                <a href="{{ route('admin.users.index') }}" class="inline-flex items-center justify-center px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#cad8e5] text-[#2e2f2c] hover:bg-[#aabdd2] transition shadow-sm">
                    Manage Users
                </a>
                <a href="{{ route('admin.properties.index') }}" class="inline-flex items-center justify-center px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#cad8e5] text-[#2e2f2c] hover:bg-[#aabdd2] transition shadow-sm">
                    Manage Properties
                </a>
                <a href="{{ route('admin.storage.index') }}" class="inline-flex items-center justify-center px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-[#6a6c6a]/30 text-[#2e2f2c] dark:text-white border border-[#cad8e5] dark:border-[#6a6c6a] hover:bg-[#dae4ee] dark:hover:bg-[#6a6c6a]/50 transition shadow-sm">
                    Store Housing
                </a>
            </div>
        </div>
    </x-slot>

    <div class="py-8 bg-[#dae4ee] dark:bg-[#2e2f2c] min-h-screen transition-colors duration-200" 
         x-data="{ darkMode: localStorage.getItem('dark') === 'true' }" 
         :class="{ 'dark': darkMode }"
         x-init="$watch('darkMode', val => localStorage.setItem('dark', val))">
         
        <script>
            if (localStorage.getItem('dark') === 'true' || (!('dark' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark');
            }
        </script>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            
            {{-- Admin Navigation Tabs --}}
            <div class="bg-white dark:bg-[#6a6c6a]/30 border border-[#cad8e5] dark:border-[#8da5c0]/40 rounded-2xl p-3 shadow-sm flex items-center justify-between gap-2 overflow-x-auto">
                <div class="flex items-center gap-2">
                    <a href="{{ route('admin.dashboard') }}" class="px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap {{ request()->routeIs('admin.dashboard') ? 'bg-[#cad8e5] text-[#2e2f2c] dark:bg-[#cad8e5] dark:text-[#2e2f2c] shadow-sm' : 'text-[#6a6c6a] dark:text-[#cad8e5] hover:bg-[#dae4ee] dark:hover:bg-[#6a6c6a]' }}">
                        Dashboard &amp; Metrics
                    </a>
                    <a href="{{ route('admin.users.index') }}" class="px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap {{ request()->routeIs('admin.users.*') ? 'bg-[#cad8e5] text-[#2e2f2c] dark:bg-[#cad8e5] dark:text-[#cad8e5] shadow-sm' : 'text-[#6a6c6a] dark:text-[#cad8e5] hover:bg-[#dae4ee] dark:hover:bg-[#6a6c6a]' }}">
                        Users ({{ $totalUsers ?? 0 }})
                    </a>
                    <a href="{{ route('admin.properties.index') }}" class="px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap {{ request()->routeIs('admin.properties.*') ? 'bg-[#cad8e5] text-[#2e2f2c] dark:bg-[#cad8e5] dark:text-[#cad8e5] shadow-sm' : 'text-[#6a6c6a] dark:text-[#cad8e5] hover:bg-[#dae4ee] dark:hover:bg-[#6a6c6a]' }}">
                        Properties ({{ $totalProperties ?? 0 }})
                    </a>
                    <a href="{{ route('admin.bookings.index') }}" class="px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap {{ request()->routeIs('admin.bookings.*') ? 'bg-[#cad8e5] text-[#2e2f2c] dark:bg-[#cad8e5] dark:text-[#cad8e5] shadow-sm' : 'text-[#6a6c6a] dark:text-[#cad8e5] hover:bg-[#dae4ee] dark:hover:bg-[#6a6c6a]' }}">
                        Bookings ({{ $totalBookings ?? 0 }})
                    </a>
                    <a href="{{ route('admin.transports.index') }}" class="px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap {{ request()->routeIs('admin.transports.*') ? 'bg-[#cad8e5] text-[#2e2f2c] dark:bg-[#cad8e5] dark:text-[#cad8e5] shadow-sm' : 'text-[#6a6c6a] dark:text-[#cad8e5] hover:bg-[#dae4ee] dark:hover:bg-[#6a6c6a]' }}">
                        Transports
                    </a>
                    <a href="{{ route('admin.storage.index') }}" class="px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap {{ request()->routeIs('admin.storage.*') ? 'bg-[#cad8e5] text-[#2e2f2c] dark:bg-[#cad8e5] dark:text-[#cad8e5] shadow-sm' : 'text-[#6a6c6a] dark:text-[#cad8e5] hover:bg-[#dae4ee] dark:hover:bg-[#6a6c6a]' }}">
                        Store Housing
                    </a>
                </div>
            </div>

            {{-- Stat cards --}}
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {{-- Revenue Metric Card --}}
                <div class="bg-white dark:bg-[#6a6c6a]/30 border border-[#cad8e5] dark:border-[#8da5c0]/40 rounded-2xl p-5 shadow-sm flex items-center space-x-4">
                    <div class="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-sm">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                    </div>
                    <div>
                        <p class="text-[11px] uppercase tracking-wider font-semibold text-[#6a6c6a] dark:text-[#cad8e5]">Total Revenue</p>
                        <p class="text-xl font-bold text-[#2e2f2c] dark:text-white mt-0.5">KSh {{ number_format($combinedRevenue ?? 0, 2) }}</p>
                        <p class="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Paystack &amp; Mpesa Verified</p>
                    </div>
                </div>

                {{-- Users Breakdown Card --}}
                <a href="{{ route('admin.users.index') }}" class="bg-white dark:bg-[#6a6c6a]/30 border border-[#cad8e5] dark:border-[#8da5c0]/40 rounded-2xl p-5 shadow-sm flex items-center space-x-4 transition hover:border-[#8da5c0]">
                    <div class="w-12 h-12 rounded-xl bg-[#dae4ee] dark:bg-[#2e2f2c] border border-[#cad8e5] dark:border-[#6a6c6a] text-[#2e2f2c] dark:text-[#aabdd2] flex items-center justify-center shadow-sm">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
                        </svg>
                    </div>
                    <div>
                        <p class="text-[11px] uppercase tracking-wider font-semibold text-[#6a6c6a] dark:text-[#cad8e5]">Total Users ({{ $totalUsers }})</p>
                        <p class="text-xs font-bold text-[#2e2f2c] dark:text-white mt-0.5">Students: {{ $totalStudents }} | Landlords: {{ $totalLandlords }}</p>
                        <p class="text-[10px] text-[#6a6c6a] dark:text-[#cad8e5]">Drivers: {{ $totalDrivers }} | +{{ $newUsersThisMonth }} this month</p>
                    </div>
                </a>

                {{-- Properties Metric Card --}}
                <a href="{{ route('admin.properties.index') }}" class="bg-white dark:bg-[#6a6c6a]/30 border border-[#cad8e5] dark:border-[#8da5c0]/40 rounded-2xl p-5 shadow-sm flex items-center space-x-4 transition hover:border-[#8da5c0]">
                    <div class="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-sm">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                        </svg>
                    </div>
                    <div>
                        <p class="text-[11px] uppercase tracking-wider font-semibold text-[#6a6c6a] dark:text-[#cad8e5]">Properties ({{ $totalProperties }})</p>
                        <p class="text-xs font-bold text-[#2e2f2c] dark:text-white mt-0.5">Verified: {{ $verifiedProperties }} | Pending: {{ $unverifiedProperties }}</p>
                        <p class="text-[10px] text-[#6a6c6a] dark:text-[#cad8e5]">+{{ $propertiesThisMonth }} listed this month</p>
                    </div>
                </a>

                {{-- Bookings Metric Card --}}
                <a href="{{ route('admin.bookings.index') }}" class="bg-white dark:bg-[#6a6c6a]/30 border border-[#cad8e5] dark:border-[#8da5c0]/40 rounded-2xl p-5 shadow-sm flex items-center space-x-4 transition hover:border-[#8da5c0]">
                    <div class="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/50 text-amber-600 dark:text-amber-400 flex items-center justify-center shadow-sm">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
                        </svg>
                    </div>
                    <div>
                        <p class="text-[11px] uppercase tracking-wider font-semibold text-[#6a6c6a] dark:text-[#cad8e5]">Bookings ({{ $totalBookings }})</p>
                        <p class="text-xs font-bold text-[#2e2f2c] dark:text-white mt-0.5">Approved: {{ $approvedBookings }} | Pending: {{ $pendingBookings }}</p>
                        <p class="text-[10px] text-[#6a6c6a] dark:text-[#cad8e5]">Rejected: {{ $rejectedBookings }}</p>
                    </div>
                </a>
            </div>

            {{-- Bar Graphs Section: User Distribution & Payment Revenue Trends --}}
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {{-- User Distribution Bar Graph --}}
                <div class="bg-white dark:bg-[#6a6c6a]/30 border border-[#cad8e5] dark:border-[#8da5c0]/40 rounded-2xl shadow-sm p-6 space-y-4">
                    <div class="flex items-center justify-between border-b border-[#cad8e5] dark:border-[#6a6c6a] pb-3">
                        <h3 class="text-sm font-bold text-[#2e2f2c] dark:text-white flex items-center gap-2">
                            <span>👥 User Distribution Analytics</span>
                        </h3>
                        <span class="text-xs font-semibold text-[#6a6c6a] dark:text-[#cad8e5]">Total: {{ $totalUsers }} Users</span>
                    </div>

                    <div class="space-y-4 pt-3">
                        @php
                            $maxUserCount = max(array_values($userDistribution)) > 0 ? max(array_values($userDistribution)) : 1;
                        @endphp
                        @foreach($userDistribution as $role => $count)
                            @php
                                $percent = round(($count / $maxUserCount) * 100);
                            @endphp
                            <div class="space-y-1.5">
                                <div class="flex justify-between text-xs font-medium text-[#2e2f2c] dark:text-white">
                                    <span>{{ $role }}</span>
                                    <span class="font-bold">{{ number_format($count) }} users</span>
                                </div>
                                <div class="w-full bg-[#dae4ee] dark:bg-[#2e2f2c] h-3.5 rounded-full overflow-hidden p-0.5">
                                    <div class="bg-[#2e2f2c] dark:bg-white h-full rounded-full transition-all duration-500" style="width: {{ max($percent, 5) }}%;"></div>
                                </div>
                            </div>
                        @endforeach
                    </div>
                </div>

                {{-- Payment Revenue Trends Bar Graph --}}
                <div class="bg-white dark:bg-[#6a6c6a]/30 border border-[#cad8e5] dark:border-[#8da5c0]/40 rounded-2xl shadow-sm p-6 space-y-4">
                    <div class="flex items-center justify-between border-b border-[#cad8e5] dark:border-[#6a6c6a] pb-3">
                        <h3 class="text-sm font-bold text-[#2e2f2c] dark:text-white flex items-center gap-2">
                            <span>💳 Payment Revenue Trends (Last 6 Months)</span>
                        </h3>
                        <span class="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Total: KSh {{ number_format($combinedRevenue, 2) }}</span>
                    </div>

                    <div class="space-y-4 pt-3">
                        @php
                            $maxRevenue = max(array_values($monthlyPayments)) > 0 ? max(array_values($monthlyPayments)) : 1;
                        @endphp
                        @foreach($monthlyPayments as $month => $rev)
                            @php
                                $revPercent = round(($rev / $maxRevenue) * 100);
                            @endphp
                            <div class="space-y-1.5">
                                <div class="flex justify-between text-xs font-medium text-[#2e2f2c] dark:text-white">
                                    <span>{{ $month }}</span>
                                    <span class="font-bold">KSh {{ number_format($rev, 2) }}</span>
                                </div>
                                <div class="w-full bg-[#dae4ee] dark:bg-[#2e2f2c] h-3.5 rounded-full overflow-hidden p-0.5">
                                    <div class="bg-emerald-600 dark:bg-emerald-400 h-full rounded-full transition-all duration-500" style="width: {{ max($revPercent, 5) }}%;"></div>
                                </div>
                            </div>
                        @endforeach
                    </div>
                </div>

            </div>

        </div>
    </div>
</x-app-layout>
