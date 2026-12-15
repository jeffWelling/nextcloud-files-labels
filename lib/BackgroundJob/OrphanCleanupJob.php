<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 Jeff Welling <real.jeff.welling@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\FilesLabels\BackgroundJob;

use OCA\FilesLabels\Db\LabelMapper;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\BackgroundJob\IJob;
use OCP\BackgroundJob\TimedJob;
use Psr\Log\LoggerInterface;

class OrphanCleanupJob extends TimedJob {
	public function __construct(
		ITimeFactory $time,
		private LabelMapper $mapper,
		private LoggerInterface $logger,
	) {
		parent::__construct($time);
		$this->setInterval(24 * 60 * 60);
		$this->setTimeSensitivity(IJob::TIME_INSENSITIVE);
		$this->setAllowParallelRuns(false);
	}

	protected function run($argument): void {
		$deleted = $this->mapper->cleanupOrphanedLabels();
		if ($deleted > 0) {
			$this->logger->info('Removed {count} orphaned file labels', [
				'app' => 'files_labels',
				'count' => $deleted,
			]);
		}
	}
}
