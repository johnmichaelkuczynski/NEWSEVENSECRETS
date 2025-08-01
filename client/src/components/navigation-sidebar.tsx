import { ScrollArea } from "@/components/ui/scroll-area";
import { bookContent as paperContent } from "@shared/book-content";

// Create a table of contents based on the stress management content
// Mapping based on actual SECRET locations in the content:
// SECRET 1 starts in section-1 (line 52)
// SECRET 2 starts in section-3 (line 148) 
// SECRET 3 starts in section-4 (line 269)
// SECRET 4 starts in section-5 (line 356)
// SECRET 5 starts in section-7 (line 460)
// SECRET 6 starts in section-8 (line 563)
// SECRET 7 starts in section-9 (line 648)
const createTableOfContents = () => {
  const tableOfContents: Array<{ id: string; title: string; level: number }> = [
    { id: "section-1", title: "Introduction & Secret 1: Take Total Responsibility", level: 0 },
    { id: "section-2", title: "Secret 1 Continued", level: 1 },
    { id: "section-3", title: "Secret 2: Disconnect External from Internal", level: 0 },
    { id: "section-4", title: "Secret 3: Identify Needs vs Wants", level: 0 },
    { id: "section-5", title: "Secret 4: Give Up Being Right", level: 0 },
    { id: "section-6", title: "Secret 4 Continued", level: 1 },
    { id: "section-7", title: "Secret 5: You Don't Know for Certain", level: 0 },
    { id: "section-8", title: "Secret 6: Speculate Positively", level: 0 },
    { id: "section-9", title: "Secret 7: Love Yourself First", level: 0 },
    { id: "section-10", title: "Secret 7 Continued", level: 1 },
    { id: "section-11", title: "Advanced Wisdom", level: 0 },
    { id: "section-12", title: "Final Thoughts", level: 0 }
  ];
  
  return tableOfContents;
};

const tableOfContents = createTableOfContents();



export default function NavigationSidebar() {
  const handleNavClick = (id: string) => {
    console.log(`Clicking navigation item: ${id}`);
    
    // Find the target section element
    const element = document.getElementById(id);
    console.log(`Found element by ID: ${!!element}`);
    
    if (element) {
      console.log(`Scrolling to element: ${element.tagName}#${element.id}`);
      
      // Find the ScrollArea container
      const scrollContainer = document.querySelector('[data-radix-scroll-area-viewport]');
      
      if (scrollContainer) {
        // Get the element's position relative to the scroll container's content
        const scrollContent = scrollContainer.querySelector('[data-document-content]');
        if (scrollContent) {
          const contentRect = scrollContent.getBoundingClientRect();
          const elementRect = element.getBoundingClientRect();
          
          // Calculate offset from the top of the scrollable content
          const offsetTop = elementRect.top - contentRect.top;
          
          scrollContainer.scrollTo({
            top: offsetTop + scrollContainer.scrollTop - 100, // 100px offset from top
            behavior: 'smooth'
          });
          
          console.log(`Scrolled to calculated position: ${offsetTop + scrollContainer.scrollTop - 100}`);
        } else {
          // Simple approach - scroll to element offset
          const elementTop = element.offsetTop;
          scrollContainer.scrollTo({
            top: elementTop - 100,
            behavior: 'smooth'
          });
          console.log(`Scrolled using offsetTop: ${elementTop - 100}`);
        }
      } else {
        // Fallback to regular scrollIntoView
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        console.log('Used fallback scrollIntoView');
      }
      
      // Add a temporary highlight to show the user where they landed
      element.style.backgroundColor = '#fef3c7';
      element.style.transition = 'background-color 0.3s ease';
      setTimeout(() => {
        element.style.backgroundColor = '';
        setTimeout(() => {
          element.style.transition = '';
        }, 300);
      }, 2000);
    } else {
      console.log(`No element found for navigation ID: ${id}`);
    }
  };

  return (
    <aside className="w-48 bg-card shadow-sm border-r border-border sticky top-16 h-[calc(100vh-160px)]">
      <div className="p-3 h-full flex flex-col">
        <h3 className="font-inter font-semibold text-sm text-foreground mb-3 flex-shrink-0">
          Table of Contents
        </h3>
        <ScrollArea className="flex-1 h-full">
          <div className="pr-2">
            <nav className="space-y-1">
              {tableOfContents.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => handleNavClick(entry.id)}
                  className={`block w-full text-left px-2 py-1.5 text-xs hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded transition-colors font-normal ${
                    entry.level === 0 ? 'text-slate-800 dark:text-slate-200' : 
                    entry.level === 1 ? 'pl-4 text-slate-700 dark:text-slate-300' : 
                    'pl-6 text-slate-700 dark:text-slate-300'
                  }`}
                  title={entry.title}
                >
                  <span className="block text-xs leading-tight whitespace-normal">
                    {entry.title}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </ScrollArea>
      </div>
    </aside>
  );
}
