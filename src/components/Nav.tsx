export default function Nav() {
  return (
    <header class="fixed inset-x-0 top-0 z-50 bg-ink">
      <nav aria-label="Primary" class="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div class="flex items-center justify-between border-b border-line py-4 sm:py-5">
          <a href="#top" class="font-display text-3xl font-bold tracking-[-0.09em]" aria-label="Miroslav Mitrović — home">
            MM<sup class="ml-1 align-middle font-body text-xs font-normal">©</sup>
          </a>
          <span class="meta hidden text-ash md:block">Belgrade, Serbia</span>
          <ul class="meta flex gap-2 min-[370px]:gap-5 sm:gap-10">
            <li><a href="#work">Work</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact ↗</a></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
