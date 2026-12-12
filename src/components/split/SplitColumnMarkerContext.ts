import React from 'react';

/**
 * Whether a `Stack.Host` rendered here asks a `Split.Column` or a
 * `Split.Inspector` to integrate with it.
 *
 * `Split.Column` and `Split.Inspector` provide `true`, unless they have
 * `disableStackIntegration`.
 * `Stack.Host` provides to its screens whether it is integrated with the
 * column or inspector. Components that render their children in a native
 * container of their own reset it to `false`: `Stack.Screen`, `Tabs.Host`,
 * the sheets, contained modals and full-screen modals.
 */
const SplitColumnMarkerContext = React.createContext<boolean>(false);

export default SplitColumnMarkerContext;
