/**
 * SPDX-FileCopyrightText: 2025 Jeff Welling <real.jeff.welling@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import Vue from 'vue'
import { FileType, getSidebar } from '@nextcloud/files'
import { translate as t } from '@nextcloud/l10n'
import LabelsSidebarTab from './views/LabelsSidebarTab.vue'

const TAG_NAME = 'files_labels-sidebar-tab'
const labelIconSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M17,3H7A2,2 0,0,0 5,5V21L12,18L19,21V5A2,2 0,0,0 17,3M17,18L12,15.82L7,18V5H17Z"/></svg>'

// Nextcloud 33+ hosts sidebar tabs as web components. The existing Vue 2
// view stays in the light DOM so its styles and the server theme apply.
const LabelsView = Vue.extend({
	data: () => ({ fileInfo: {} }),
	render(h) {
		return h(LabelsSidebarTab, { props: { fileInfo: this.fileInfo } })
	},
})

class LabelsSidebarElement extends HTMLElement {
	constructor() {
		super()
		this._node = null
		this._view = null
	}

	get node() {
		return this._node
	}

	set node(node) {
		this._node = node
		this.updateNode()
	}

	connectedCallback() {
		if (this._view) {
			return
		}
		this._view = new LabelsView()
		this.updateNode()
		this._view.$mount()
		this.appendChild(this._view.$el)
	}

	disconnectedCallback() {
		this._view?.$destroy()
		this._view = null
		this.replaceChildren()
	}

	updateNode() {
		if (this._view) {
			this._view.fileInfo = { id: this._node?.fileid }
		}
	}
}

getSidebar().registerTab({
	id: 'files_labels',
	displayName: t('files_labels', 'Labels'),
	iconSvgInline: labelIconSvg,
	order: 50,
	tagName: TAG_NAME,
	enabled: ({ node }) => node.type === FileType.File,
	async onInit() {
		if (!customElements.get(TAG_NAME)) {
			customElements.define(TAG_NAME, LabelsSidebarElement)
		}
	},
})
