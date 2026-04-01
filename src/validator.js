import { NAV_ITEMS, HOUR_IN_DAYS, MIDNIGHT_HOUR } from './constants'

export function isValidPage(page) {
  return Object.keys(NAV_ITEMS).includes(page)
}

export function isTimelineValid({ hour }) {
  return typeof hour === 'number' && hour >= MIDNIGHT_HOUR && hour < HOUR_IN_DAYS
}

export function validateSelectOptions(options) {
  return options.every(isSelectOptionValid)
}

function isSelectOptionValid({value, label}){
  return typeof value === 'number' && typeof label === 'string'
}
