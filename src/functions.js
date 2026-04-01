import { PAGE_TIMELINE, HOUR_IN_DAYS, MIDNIGHT_HOUR } from './constants';
import { isValidPage } from './validator';



export function normalizePageHash() {
    const page = window.location.hash.slice(1)

    if(isValidPage(page)){

        return page
    }

    window.location.hash = PAGE_TIMELINE

    return PAGE_TIMELINE
}

export  function generateTimelineItems() {
    const timelineItems = []

        for (let hour = MIDNIGHT_HOUR; hour < HOUR_IN_DAYS; hour++) {
            timelineItems.push({hour})   
        }

        return timelineItems
    }