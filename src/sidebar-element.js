/**
 * SPDX-FileCopyrightText: 2025 Jeff Welling <real.jeff.welling@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import Vue from 'vue'
import LabelsSidebarTab from './views/LabelsSidebarTab.vue'

// Nextcloud 33+ hosts sidebar tabs as web components. Keep the existing Vue 2
// view in the light DOM so its styles and the server theme apply.
const LabelsView = Vue.extend({
	data: () => ({ fileInfo: {} }),
	render(h) {
		return h(LabelsSidebarTab, { props: { fileInfo: this.fileInfo } })
	},
})

export class LabelsSidebarElement extends HTMLElement {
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
