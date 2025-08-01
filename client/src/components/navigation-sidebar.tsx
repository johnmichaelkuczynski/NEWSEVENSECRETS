import { ScrollArea } from "@/components/ui/scroll-area";

// Table of contents based on exact text beginnings in the document
const tableOfContents: Array<{ searchText: string; title: string; level: number }> = [
  { searchText: "Before you begin the journey of effortless stress elimination", title: "Introduction", level: 0 },
  { searchText: "Phase One: Notice After the Fact", title: "Phase One: Notice After the Fact", level: 1 },
  { searchText: "Phase Two: Notice While It's Happening", title: "Phase Two: Notice While It's Happening", level: 1 },
  { searchText: "Phase Three: Notice Before It Happens", title: "Phase Three: Notice Before It Happens", level: 1 },
  { searchText: "SECRET 1", title: "SECRET 1", level: 0 },
  { searchText: "TAKE TOTAL RESPONSIBILITY FOR EVERYTHING IN YOUR LIFE", title: "Take Total Responsibility", level: 1 },
  { searchText: "SECRET 2", title: "SECRET 2", level: 0 },
  { searchText: "SECRET 3", title: "SECRET 3", level: 0 },
  { searchText: "SECRET 4", title: "SECRET 4", level: 0 },
  { searchText: "Give Up Being Right", title: "Give Up Being Right", level: 1 },
  { searchText: "SECRET 5", title: "SECRET 5", level: 0 },
  { searchText: "SECRET 6", title: "SECRET 6", level: 0 },
  { searchText: "SECRET 7", title: "SECRET 7", level: 0 }
];



export default function NavigationSidebar() {
  const handleNavClick = (searchText: string) => {
    console.log(`Searching for exact text: "${searchText}"`);
    
    // Find the document content area
    const contentArea = document.querySelector('[data-document-content]');
    if (!contentArea) {
      console.log('Document content area not found');
      return;
    }
    
    // Use TreeWalker to find the exact text node
    const walker = document.createTreeWalker(
      contentArea,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );
    
    let textNode: Text | null = null;
    let node: Node | null;
    
    while (node = walker.nextNode()) {
      const text = node.textContent || '';
      const trimmedText = text.trim();
      
      // Look for exact match at the beginning of this text node
      if (trimmedText.startsWith(searchText.trim()) && trimmedText.length >= searchText.length) {
        textNode = node as Text;
        console.log(`Found exact text match: "${text.substring(0, 100)}..."`);
        break;
      }
    }
    
    if (textNode && textNode.parentElement) {
      const parentElement = textNode.parentElement;
      console.log(`Scrolling to parent of text node: ${parentElement.tagName}`);
      parentElement.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      console.log(`No exact text match found for: "${searchText}"`);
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
              {tableOfContents.map((entry, index) => (
                <button
                  key={index}
                  onClick={() => handleNavClick(entry.searchText)}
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
