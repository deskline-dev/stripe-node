/**
 * Stripe profit-and-loss: list, get, create, update, void, delete and batch through Deskline dispatch.
 * Generated from the Deskline coverage data for this connector.
 */
import { CursorPage } from "../core/pagination";
import type { RequestOptions } from "../core/request";
import {
  Resource,
  type ConnectorRecord,
  type DispatchInput,
  type DispatchTransport,
  type ListParams,
} from "./dispatch";

export class ProfitAndLossResource extends Resource {
  constructor(transport: DispatchTransport, consumerId?: string) {
    super(transport, "profit-and-loss", consumerId);
  }

  /** List one page of profit-and-loss records. */
  list(
    params: ListParams = {},
    options?: RequestOptions,
  ): Promise<CursorPage<ConnectorRecord>> {
    return this.transport.dispatchListPage<ConnectorRecord>(
      this.input("list", { limit: params.limit, cursor: params.cursor }),
      options,
    );
  }

  /** Fetch every profit-and-loss record, following cursors. */
  async listAll(
    params: ListParams = {},
    options?: RequestOptions,
  ): Promise<ConnectorRecord[]> {
    const out: ConnectorRecord[] = [];
    for await (const item of await this.list(params, options)) out.push(item);
    return out;
  }
  /** Get one profit-and-loss record by ID. */
  retrieve(id: string, options?: RequestOptions): Promise<ConnectorRecord> {
    return this.transport.dispatch<ConnectorRecord>(
      this.input("get", { id }), options);
  }
  /** Create a profit-and-loss record. Retried safely: writes carry an idempotency key. */
  create(
    record: Record<string, unknown>,
    options?: RequestOptions,
  ): Promise<ConnectorRecord> {
    return this.transport.dispatch<ConnectorRecord>(
      this.input("create", { record }), options);
  }
  /** Update a profit-and-loss record by ID. */
  update(
    id: string,
    record: Record<string, unknown>,
    options?: RequestOptions,
  ): Promise<ConnectorRecord> {
    return this.transport.dispatch<ConnectorRecord>(
      this.input("update", { id, record }), options);
  }
  /** Void a profit-and-loss record by ID. */
  void(id: string, options?: RequestOptions): Promise<ConnectorRecord> {
    return this.transport.dispatch<ConnectorRecord>(
      this.input("void", { id }), options);
  }
  /** Delete a profit-and-loss record by ID. Needs a delete-scoped Deskline API key. */
  delete(id: string, options?: RequestOptions): Promise<ConnectorRecord> {
    return this.transport.dispatch<ConnectorRecord>(
      this.input("delete", { id }), options);
  }
  /** Run one operation over many profit-and-loss records in a single dispatch. */
  batch(
    records: Record<string, unknown>[],
    itemOperation = "create",
    options?: RequestOptions,
  ): Promise<unknown> {
    return this.transport.dispatch(
      this.input("batch", { records, itemOperation }), options);
  }
}
