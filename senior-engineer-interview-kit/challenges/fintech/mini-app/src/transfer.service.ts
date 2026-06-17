import type { TransferRequest, TransferResult } from "./types";
import { IdempotencyStore } from "./idempotency";
import { InMemoryLedger } from "./ledger";

export class TransferService {
  constructor(
    private readonly ledger: InMemoryLedger,
    private readonly idempotency: IdempotencyStore<TransferResult> = new IdempotencyStore()
  ) {}

  transfer(_request: TransferRequest): TransferResult {
    // TODO: Implement the transfer flow described in README.md.
    throw new Error("TODO: implement idempotent wallet transfer");
  }
}
