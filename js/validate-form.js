export function validateForm ({protocolId, place, area}) {
if ((protocolId === '') || (place === null) || (area === 0)) {
    return false
} else {
    return true
}
}