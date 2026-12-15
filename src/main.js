/**
 * SPDX-FileCopyrightText: 2025 Jeff Welling <real.jeff.welling@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { FileType, getSidebar } from '@nextcloud/files'
import { translate as t } from '@nextcloud/l10n'

const TAG_NAME = 'files_labels-sidebar-tab'
const labelIconSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M17,3H7A2,2 0,0,0 5,5V21L12,18L19,21V5A2,2 0,0,0 17,3M17,18L12,15.82L7,18V5H17Z"/></svg>'

getSidebar().registerTab({
	id: 'files_labels',
	displayName: t('files_labels', 'Labels'),
	iconSvgInline: labelIconSvg,
	order: 50,
	tagName: TAG_NAME,
	enabled: ({ node }) => node.type === FileType.File,
	async onInit() {
		if (!customElements.get(TAG_NAME)) {
			const { LabelsSidebarElement } = await import('./sidebar-element.js')
			customElements.define(TAG_NAME, LabelsSidebarElement)
		}
	},
})
