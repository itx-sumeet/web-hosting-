// New company profiles from both regional collections; existing profiles keep
// their original research snapshots and are never overwritten by regional offers.
module.exports=[...require('./usa-hosting').newProviders,...require('./india-hosting').newProviders];
