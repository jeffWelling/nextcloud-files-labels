/**
 * SPDX-FileCopyrightText: 2026 Jeff Welling <real.jeff.welling@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { test, expect } from './fixtures/nextcloud'

test('a seeded file supports labels through the sidebar and OCS API', async ({ page, labels }) => {
	await labels.goToFiles()
	await expect(labels.getFileRow('labels-e2e-a.txt')).toBeVisible()
	const fileId = await labels.getFileId('labels-e2e-a.txt')
	expect(fileId).not.toBeNull()

	await labels.openLabelsSidebar('labels-e2e-a.txt')
	await expect(page.locator('.labels-sidebar-tab')).toBeVisible()

	await labels.setLabelViaAPI(fileId!, 'release_smoke', 'ok')
	const labelsForFile = await labels.getLabelsViaAPI(fileId!)
	expect(labelsForFile.release_smoke).toBe('ok')
	const bulkLabels = await labels.getBulkLabelsViaAPI([fileId!])
	expect(bulkLabels[fileId!].release_smoke).toBe('ok')
	await labels.deleteLabelViaAPI(fileId!, 'release_smoke')
})
