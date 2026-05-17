export { $, $$, injectCSS, arrive } from "../../../libraries/sky-helper/dist/index.mjs"
import { mergeArrays } from "../../../libraries/sky-helper/dist/index.mjs"

export const isDebug = process.env.NODE_ENV === 'development';

export enum MatchType {
    StartsWith,
    Exact
}

type SubDomain = `/${string}`;

/**
 * is url matching against a set of domains and subdomains
 */
export function isUrlMatching(matchingDomainList: Array<string | string[]>, matchType: MatchType, matchingSubdomains: SubDomain[] = ["/"]): boolean {
    const matchingDomains = mergeArrays(matchingDomainList);
    const currentDomain = window.location.origin;
    const currentSubdomain = trimLeftSlashes(window.location.pathname);

    return matchingDomains.some(matchingDomain => {
        const isDomainMatching = matchingDomain === currentDomain;
        const isSubdomainMatching = matchingSubdomains.some(matchingSubdomain => {
            if (matchType === MatchType.Exact) {   
                return matchingSubdomain === currentSubdomain;
            } else if (matchType === MatchType.StartsWith) {
                return currentSubdomain.startsWith(matchingSubdomain);
            }
        })

        return isDomainMatching && isSubdomainMatching;
    })
}

function trimLeftSlashes(string: string) {
    return string.replace(/^\/+/, "/") as SubDomain;
}

export function blockEventListener(eventTypes: string[]) {
    const originalAddEventListener = EventTarget.prototype.addEventListener;

    EventTarget.prototype.addEventListener = function(type, listener, options) {
        if (eventTypes.includes(type)) {
            if (isDebug) {
                console.log(`Adding event listener was cancelled.`);
                console.log({
                    type: type,
                    listener: listener,
                    options: options
                })
            }
            // do not add the eventlistener
            return;
        }

        originalAddEventListener.call(this, type, listener, options);
    };
}

// "freeze" a property that does not exist yet
// this method allows us to prevent a property from being added to the window
// and "override" it with a custom value
export function freezeProperty(object: object, property: PropertyKey, returnValue: object = {}) {
    Object.defineProperty(object, property, {
        value: returnValue,
        writable: false,
        configurable: false
    });
}

// navigate to page while keeping the history entry
export function navigateTo(url: string) {
    window.location.assign(url);
}

// UNUSED

function blockCreatingScripts() {
    const originalCreateElement = document.createElement;
    
    document.createElement = function(tagName: string, options: object) {
        if (tagName.toLowerCase() === 'script') {
            return document.createElement('span');
        }
        return originalCreateElement.call(this, tagName, options);
    };
}


function logAddedScripts() {
    const observer = new MutationObserver((mutationRecords) => {
        mutationRecords.forEach(mutationRecord => {
            if (mutationRecord.target instanceof HTMLScriptElement) {
                const addedScripts = Array.from(mutationRecord.addedNodes);
                addedScripts.forEach(addedScript => {
                    console.log(addedScript);
                })
           }
        })
    });

    observer.observe(document.documentElement, { childList: true, subtree: true });
}

