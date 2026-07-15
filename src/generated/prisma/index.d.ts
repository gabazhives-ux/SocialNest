
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model SmmService
 * 
 */
export type SmmService = $Result.DefaultSelection<Prisma.$SmmServicePayload>
/**
 * Model SmmOrder
 * 
 */
export type SmmOrder = $Result.DefaultSelection<Prisma.$SmmOrderPayload>
/**
 * Model Deposit
 * 
 */
export type Deposit = $Result.DefaultSelection<Prisma.$DepositPayload>
/**
 * Model DigitalAccount
 * 
 */
export type DigitalAccount = $Result.DefaultSelection<Prisma.$DigitalAccountPayload>
/**
 * Model WalletTransaction
 * 
 */
export type WalletTransaction = $Result.DefaultSelection<Prisma.$WalletTransactionPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.smmService`: Exposes CRUD operations for the **SmmService** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SmmServices
    * const smmServices = await prisma.smmService.findMany()
    * ```
    */
  get smmService(): Prisma.SmmServiceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.smmOrder`: Exposes CRUD operations for the **SmmOrder** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SmmOrders
    * const smmOrders = await prisma.smmOrder.findMany()
    * ```
    */
  get smmOrder(): Prisma.SmmOrderDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.deposit`: Exposes CRUD operations for the **Deposit** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Deposits
    * const deposits = await prisma.deposit.findMany()
    * ```
    */
  get deposit(): Prisma.DepositDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.digitalAccount`: Exposes CRUD operations for the **DigitalAccount** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DigitalAccounts
    * const digitalAccounts = await prisma.digitalAccount.findMany()
    * ```
    */
  get digitalAccount(): Prisma.DigitalAccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.walletTransaction`: Exposes CRUD operations for the **WalletTransaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WalletTransactions
    * const walletTransactions = await prisma.walletTransaction.findMany()
    * ```
    */
  get walletTransaction(): Prisma.WalletTransactionDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    SmmService: 'SmmService',
    SmmOrder: 'SmmOrder',
    Deposit: 'Deposit',
    DigitalAccount: 'DigitalAccount',
    WalletTransaction: 'WalletTransaction'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "smmService" | "smmOrder" | "deposit" | "digitalAccount" | "walletTransaction"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      SmmService: {
        payload: Prisma.$SmmServicePayload<ExtArgs>
        fields: Prisma.SmmServiceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SmmServiceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmServicePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SmmServiceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmServicePayload>
          }
          findFirst: {
            args: Prisma.SmmServiceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmServicePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SmmServiceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmServicePayload>
          }
          findMany: {
            args: Prisma.SmmServiceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmServicePayload>[]
          }
          create: {
            args: Prisma.SmmServiceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmServicePayload>
          }
          createMany: {
            args: Prisma.SmmServiceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SmmServiceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmServicePayload>[]
          }
          delete: {
            args: Prisma.SmmServiceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmServicePayload>
          }
          update: {
            args: Prisma.SmmServiceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmServicePayload>
          }
          deleteMany: {
            args: Prisma.SmmServiceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SmmServiceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SmmServiceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmServicePayload>[]
          }
          upsert: {
            args: Prisma.SmmServiceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmServicePayload>
          }
          aggregate: {
            args: Prisma.SmmServiceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSmmService>
          }
          groupBy: {
            args: Prisma.SmmServiceGroupByArgs<ExtArgs>
            result: $Utils.Optional<SmmServiceGroupByOutputType>[]
          }
          count: {
            args: Prisma.SmmServiceCountArgs<ExtArgs>
            result: $Utils.Optional<SmmServiceCountAggregateOutputType> | number
          }
        }
      }
      SmmOrder: {
        payload: Prisma.$SmmOrderPayload<ExtArgs>
        fields: Prisma.SmmOrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SmmOrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmOrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SmmOrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmOrderPayload>
          }
          findFirst: {
            args: Prisma.SmmOrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmOrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SmmOrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmOrderPayload>
          }
          findMany: {
            args: Prisma.SmmOrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmOrderPayload>[]
          }
          create: {
            args: Prisma.SmmOrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmOrderPayload>
          }
          createMany: {
            args: Prisma.SmmOrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SmmOrderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmOrderPayload>[]
          }
          delete: {
            args: Prisma.SmmOrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmOrderPayload>
          }
          update: {
            args: Prisma.SmmOrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmOrderPayload>
          }
          deleteMany: {
            args: Prisma.SmmOrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SmmOrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SmmOrderUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmOrderPayload>[]
          }
          upsert: {
            args: Prisma.SmmOrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmmOrderPayload>
          }
          aggregate: {
            args: Prisma.SmmOrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSmmOrder>
          }
          groupBy: {
            args: Prisma.SmmOrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<SmmOrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.SmmOrderCountArgs<ExtArgs>
            result: $Utils.Optional<SmmOrderCountAggregateOutputType> | number
          }
        }
      }
      Deposit: {
        payload: Prisma.$DepositPayload<ExtArgs>
        fields: Prisma.DepositFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DepositFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DepositFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositPayload>
          }
          findFirst: {
            args: Prisma.DepositFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DepositFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositPayload>
          }
          findMany: {
            args: Prisma.DepositFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositPayload>[]
          }
          create: {
            args: Prisma.DepositCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositPayload>
          }
          createMany: {
            args: Prisma.DepositCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DepositCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositPayload>[]
          }
          delete: {
            args: Prisma.DepositDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositPayload>
          }
          update: {
            args: Prisma.DepositUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositPayload>
          }
          deleteMany: {
            args: Prisma.DepositDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DepositUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DepositUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositPayload>[]
          }
          upsert: {
            args: Prisma.DepositUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepositPayload>
          }
          aggregate: {
            args: Prisma.DepositAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDeposit>
          }
          groupBy: {
            args: Prisma.DepositGroupByArgs<ExtArgs>
            result: $Utils.Optional<DepositGroupByOutputType>[]
          }
          count: {
            args: Prisma.DepositCountArgs<ExtArgs>
            result: $Utils.Optional<DepositCountAggregateOutputType> | number
          }
        }
      }
      DigitalAccount: {
        payload: Prisma.$DigitalAccountPayload<ExtArgs>
        fields: Prisma.DigitalAccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DigitalAccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DigitalAccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DigitalAccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DigitalAccountPayload>
          }
          findFirst: {
            args: Prisma.DigitalAccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DigitalAccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DigitalAccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DigitalAccountPayload>
          }
          findMany: {
            args: Prisma.DigitalAccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DigitalAccountPayload>[]
          }
          create: {
            args: Prisma.DigitalAccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DigitalAccountPayload>
          }
          createMany: {
            args: Prisma.DigitalAccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DigitalAccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DigitalAccountPayload>[]
          }
          delete: {
            args: Prisma.DigitalAccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DigitalAccountPayload>
          }
          update: {
            args: Prisma.DigitalAccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DigitalAccountPayload>
          }
          deleteMany: {
            args: Prisma.DigitalAccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DigitalAccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DigitalAccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DigitalAccountPayload>[]
          }
          upsert: {
            args: Prisma.DigitalAccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DigitalAccountPayload>
          }
          aggregate: {
            args: Prisma.DigitalAccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDigitalAccount>
          }
          groupBy: {
            args: Prisma.DigitalAccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<DigitalAccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.DigitalAccountCountArgs<ExtArgs>
            result: $Utils.Optional<DigitalAccountCountAggregateOutputType> | number
          }
        }
      }
      WalletTransaction: {
        payload: Prisma.$WalletTransactionPayload<ExtArgs>
        fields: Prisma.WalletTransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WalletTransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WalletTransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTransactionPayload>
          }
          findFirst: {
            args: Prisma.WalletTransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WalletTransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTransactionPayload>
          }
          findMany: {
            args: Prisma.WalletTransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTransactionPayload>[]
          }
          create: {
            args: Prisma.WalletTransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTransactionPayload>
          }
          createMany: {
            args: Prisma.WalletTransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WalletTransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTransactionPayload>[]
          }
          delete: {
            args: Prisma.WalletTransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTransactionPayload>
          }
          update: {
            args: Prisma.WalletTransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTransactionPayload>
          }
          deleteMany: {
            args: Prisma.WalletTransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WalletTransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WalletTransactionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTransactionPayload>[]
          }
          upsert: {
            args: Prisma.WalletTransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletTransactionPayload>
          }
          aggregate: {
            args: Prisma.WalletTransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWalletTransaction>
          }
          groupBy: {
            args: Prisma.WalletTransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<WalletTransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.WalletTransactionCountArgs<ExtArgs>
            result: $Utils.Optional<WalletTransactionCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    smmService?: SmmServiceOmit
    smmOrder?: SmmOrderOmit
    deposit?: DepositOmit
    digitalAccount?: DigitalAccountOmit
    walletTransaction?: WalletTransactionOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    deposits: number
    purchasedAccounts: number
    orders: number
    transactions: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    deposits?: boolean | UserCountOutputTypeCountDepositsArgs
    purchasedAccounts?: boolean | UserCountOutputTypeCountPurchasedAccountsArgs
    orders?: boolean | UserCountOutputTypeCountOrdersArgs
    transactions?: boolean | UserCountOutputTypeCountTransactionsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountDepositsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DepositWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountPurchasedAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DigitalAccountWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SmmOrderWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WalletTransactionWhereInput
  }


  /**
   * Count Type SmmServiceCountOutputType
   */

  export type SmmServiceCountOutputType = {
    orders: number
  }

  export type SmmServiceCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | SmmServiceCountOutputTypeCountOrdersArgs
  }

  // Custom InputTypes
  /**
   * SmmServiceCountOutputType without action
   */
  export type SmmServiceCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmServiceCountOutputType
     */
    select?: SmmServiceCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SmmServiceCountOutputType without action
   */
  export type SmmServiceCountOutputTypeCountOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SmmOrderWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
    walletBalance: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
    walletBalance: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    name: string | null
    email: string | null
    password: string | null
    phone: string | null
    walletBalance: number | null
    role: string | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    name: string | null
    email: string | null
    password: string | null
    phone: string | null
    walletBalance: number | null
    role: string | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    password: number
    phone: number
    walletBalance: number
    role: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
    walletBalance?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
    walletBalance?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    phone?: true
    walletBalance?: true
    role?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    phone?: true
    walletBalance?: true
    role?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    phone?: true
    walletBalance?: true
    role?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    name: string
    email: string
    password: string
    phone: string | null
    walletBalance: number
    role: string
    status: string
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    phone?: boolean
    walletBalance?: boolean
    role?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deposits?: boolean | User$depositsArgs<ExtArgs>
    purchasedAccounts?: boolean | User$purchasedAccountsArgs<ExtArgs>
    orders?: boolean | User$ordersArgs<ExtArgs>
    transactions?: boolean | User$transactionsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    phone?: boolean
    walletBalance?: boolean
    role?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    phone?: boolean
    walletBalance?: boolean
    role?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    phone?: boolean
    walletBalance?: boolean
    role?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "password" | "phone" | "walletBalance" | "role" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    deposits?: boolean | User$depositsArgs<ExtArgs>
    purchasedAccounts?: boolean | User$purchasedAccountsArgs<ExtArgs>
    orders?: boolean | User$ordersArgs<ExtArgs>
    transactions?: boolean | User$transactionsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      deposits: Prisma.$DepositPayload<ExtArgs>[]
      purchasedAccounts: Prisma.$DigitalAccountPayload<ExtArgs>[]
      orders: Prisma.$SmmOrderPayload<ExtArgs>[]
      transactions: Prisma.$WalletTransactionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      email: string
      password: string
      phone: string | null
      walletBalance: number
      role: string
      status: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    deposits<T extends User$depositsArgs<ExtArgs> = {}>(args?: Subset<T, User$depositsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepositPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    purchasedAccounts<T extends User$purchasedAccountsArgs<ExtArgs> = {}>(args?: Subset<T, User$purchasedAccountsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DigitalAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    orders<T extends User$ordersArgs<ExtArgs> = {}>(args?: Subset<T, User$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SmmOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    transactions<T extends User$transactionsArgs<ExtArgs> = {}>(args?: Subset<T, User$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WalletTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly phone: FieldRef<"User", 'String'>
    readonly walletBalance: FieldRef<"User", 'Float'>
    readonly role: FieldRef<"User", 'String'>
    readonly status: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.deposits
   */
  export type User$depositsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deposit
     */
    select?: DepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deposit
     */
    omit?: DepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositInclude<ExtArgs> | null
    where?: DepositWhereInput
    orderBy?: DepositOrderByWithRelationInput | DepositOrderByWithRelationInput[]
    cursor?: DepositWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DepositScalarFieldEnum | DepositScalarFieldEnum[]
  }

  /**
   * User.purchasedAccounts
   */
  export type User$purchasedAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DigitalAccount
     */
    select?: DigitalAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DigitalAccount
     */
    omit?: DigitalAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DigitalAccountInclude<ExtArgs> | null
    where?: DigitalAccountWhereInput
    orderBy?: DigitalAccountOrderByWithRelationInput | DigitalAccountOrderByWithRelationInput[]
    cursor?: DigitalAccountWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DigitalAccountScalarFieldEnum | DigitalAccountScalarFieldEnum[]
  }

  /**
   * User.orders
   */
  export type User$ordersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmOrder
     */
    select?: SmmOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmOrder
     */
    omit?: SmmOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmOrderInclude<ExtArgs> | null
    where?: SmmOrderWhereInput
    orderBy?: SmmOrderOrderByWithRelationInput | SmmOrderOrderByWithRelationInput[]
    cursor?: SmmOrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SmmOrderScalarFieldEnum | SmmOrderScalarFieldEnum[]
  }

  /**
   * User.transactions
   */
  export type User$transactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTransaction
     */
    select?: WalletTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTransaction
     */
    omit?: WalletTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTransactionInclude<ExtArgs> | null
    where?: WalletTransactionWhereInput
    orderBy?: WalletTransactionOrderByWithRelationInput | WalletTransactionOrderByWithRelationInput[]
    cursor?: WalletTransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WalletTransactionScalarFieldEnum | WalletTransactionScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model SmmService
   */

  export type AggregateSmmService = {
    _count: SmmServiceCountAggregateOutputType | null
    _avg: SmmServiceAvgAggregateOutputType | null
    _sum: SmmServiceSumAggregateOutputType | null
    _min: SmmServiceMinAggregateOutputType | null
    _max: SmmServiceMaxAggregateOutputType | null
  }

  export type SmmServiceAvgAggregateOutputType = {
    id: number | null
    providerPrice: number | null
    sellingPrice: number | null
    minQuantity: number | null
    maxQuantity: number | null
  }

  export type SmmServiceSumAggregateOutputType = {
    id: number | null
    providerPrice: number | null
    sellingPrice: number | null
    minQuantity: number | null
    maxQuantity: number | null
  }

  export type SmmServiceMinAggregateOutputType = {
    id: number | null
    sizzleServiceId: string | null
    name: string | null
    category: string | null
    description: string | null
    providerPrice: number | null
    sellingPrice: number | null
    minQuantity: number | null
    maxQuantity: number | null
    status: string | null
    createdAt: Date | null
  }

  export type SmmServiceMaxAggregateOutputType = {
    id: number | null
    sizzleServiceId: string | null
    name: string | null
    category: string | null
    description: string | null
    providerPrice: number | null
    sellingPrice: number | null
    minQuantity: number | null
    maxQuantity: number | null
    status: string | null
    createdAt: Date | null
  }

  export type SmmServiceCountAggregateOutputType = {
    id: number
    sizzleServiceId: number
    name: number
    category: number
    description: number
    providerPrice: number
    sellingPrice: number
    minQuantity: number
    maxQuantity: number
    status: number
    createdAt: number
    _all: number
  }


  export type SmmServiceAvgAggregateInputType = {
    id?: true
    providerPrice?: true
    sellingPrice?: true
    minQuantity?: true
    maxQuantity?: true
  }

  export type SmmServiceSumAggregateInputType = {
    id?: true
    providerPrice?: true
    sellingPrice?: true
    minQuantity?: true
    maxQuantity?: true
  }

  export type SmmServiceMinAggregateInputType = {
    id?: true
    sizzleServiceId?: true
    name?: true
    category?: true
    description?: true
    providerPrice?: true
    sellingPrice?: true
    minQuantity?: true
    maxQuantity?: true
    status?: true
    createdAt?: true
  }

  export type SmmServiceMaxAggregateInputType = {
    id?: true
    sizzleServiceId?: true
    name?: true
    category?: true
    description?: true
    providerPrice?: true
    sellingPrice?: true
    minQuantity?: true
    maxQuantity?: true
    status?: true
    createdAt?: true
  }

  export type SmmServiceCountAggregateInputType = {
    id?: true
    sizzleServiceId?: true
    name?: true
    category?: true
    description?: true
    providerPrice?: true
    sellingPrice?: true
    minQuantity?: true
    maxQuantity?: true
    status?: true
    createdAt?: true
    _all?: true
  }

  export type SmmServiceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SmmService to aggregate.
     */
    where?: SmmServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SmmServices to fetch.
     */
    orderBy?: SmmServiceOrderByWithRelationInput | SmmServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SmmServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SmmServices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SmmServices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SmmServices
    **/
    _count?: true | SmmServiceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SmmServiceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SmmServiceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SmmServiceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SmmServiceMaxAggregateInputType
  }

  export type GetSmmServiceAggregateType<T extends SmmServiceAggregateArgs> = {
        [P in keyof T & keyof AggregateSmmService]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSmmService[P]>
      : GetScalarType<T[P], AggregateSmmService[P]>
  }




  export type SmmServiceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SmmServiceWhereInput
    orderBy?: SmmServiceOrderByWithAggregationInput | SmmServiceOrderByWithAggregationInput[]
    by: SmmServiceScalarFieldEnum[] | SmmServiceScalarFieldEnum
    having?: SmmServiceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SmmServiceCountAggregateInputType | true
    _avg?: SmmServiceAvgAggregateInputType
    _sum?: SmmServiceSumAggregateInputType
    _min?: SmmServiceMinAggregateInputType
    _max?: SmmServiceMaxAggregateInputType
  }

  export type SmmServiceGroupByOutputType = {
    id: number
    sizzleServiceId: string
    name: string
    category: string
    description: string | null
    providerPrice: number
    sellingPrice: number
    minQuantity: number
    maxQuantity: number
    status: string
    createdAt: Date
    _count: SmmServiceCountAggregateOutputType | null
    _avg: SmmServiceAvgAggregateOutputType | null
    _sum: SmmServiceSumAggregateOutputType | null
    _min: SmmServiceMinAggregateOutputType | null
    _max: SmmServiceMaxAggregateOutputType | null
  }

  type GetSmmServiceGroupByPayload<T extends SmmServiceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SmmServiceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SmmServiceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SmmServiceGroupByOutputType[P]>
            : GetScalarType<T[P], SmmServiceGroupByOutputType[P]>
        }
      >
    >


  export type SmmServiceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sizzleServiceId?: boolean
    name?: boolean
    category?: boolean
    description?: boolean
    providerPrice?: boolean
    sellingPrice?: boolean
    minQuantity?: boolean
    maxQuantity?: boolean
    status?: boolean
    createdAt?: boolean
    orders?: boolean | SmmService$ordersArgs<ExtArgs>
    _count?: boolean | SmmServiceCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["smmService"]>

  export type SmmServiceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sizzleServiceId?: boolean
    name?: boolean
    category?: boolean
    description?: boolean
    providerPrice?: boolean
    sellingPrice?: boolean
    minQuantity?: boolean
    maxQuantity?: boolean
    status?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["smmService"]>

  export type SmmServiceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sizzleServiceId?: boolean
    name?: boolean
    category?: boolean
    description?: boolean
    providerPrice?: boolean
    sellingPrice?: boolean
    minQuantity?: boolean
    maxQuantity?: boolean
    status?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["smmService"]>

  export type SmmServiceSelectScalar = {
    id?: boolean
    sizzleServiceId?: boolean
    name?: boolean
    category?: boolean
    description?: boolean
    providerPrice?: boolean
    sellingPrice?: boolean
    minQuantity?: boolean
    maxQuantity?: boolean
    status?: boolean
    createdAt?: boolean
  }

  export type SmmServiceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "sizzleServiceId" | "name" | "category" | "description" | "providerPrice" | "sellingPrice" | "minQuantity" | "maxQuantity" | "status" | "createdAt", ExtArgs["result"]["smmService"]>
  export type SmmServiceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | SmmService$ordersArgs<ExtArgs>
    _count?: boolean | SmmServiceCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SmmServiceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type SmmServiceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $SmmServicePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SmmService"
    objects: {
      orders: Prisma.$SmmOrderPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      sizzleServiceId: string
      name: string
      category: string
      description: string | null
      providerPrice: number
      sellingPrice: number
      minQuantity: number
      maxQuantity: number
      status: string
      createdAt: Date
    }, ExtArgs["result"]["smmService"]>
    composites: {}
  }

  type SmmServiceGetPayload<S extends boolean | null | undefined | SmmServiceDefaultArgs> = $Result.GetResult<Prisma.$SmmServicePayload, S>

  type SmmServiceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SmmServiceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SmmServiceCountAggregateInputType | true
    }

  export interface SmmServiceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SmmService'], meta: { name: 'SmmService' } }
    /**
     * Find zero or one SmmService that matches the filter.
     * @param {SmmServiceFindUniqueArgs} args - Arguments to find a SmmService
     * @example
     * // Get one SmmService
     * const smmService = await prisma.smmService.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SmmServiceFindUniqueArgs>(args: SelectSubset<T, SmmServiceFindUniqueArgs<ExtArgs>>): Prisma__SmmServiceClient<$Result.GetResult<Prisma.$SmmServicePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SmmService that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SmmServiceFindUniqueOrThrowArgs} args - Arguments to find a SmmService
     * @example
     * // Get one SmmService
     * const smmService = await prisma.smmService.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SmmServiceFindUniqueOrThrowArgs>(args: SelectSubset<T, SmmServiceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SmmServiceClient<$Result.GetResult<Prisma.$SmmServicePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SmmService that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmmServiceFindFirstArgs} args - Arguments to find a SmmService
     * @example
     * // Get one SmmService
     * const smmService = await prisma.smmService.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SmmServiceFindFirstArgs>(args?: SelectSubset<T, SmmServiceFindFirstArgs<ExtArgs>>): Prisma__SmmServiceClient<$Result.GetResult<Prisma.$SmmServicePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SmmService that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmmServiceFindFirstOrThrowArgs} args - Arguments to find a SmmService
     * @example
     * // Get one SmmService
     * const smmService = await prisma.smmService.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SmmServiceFindFirstOrThrowArgs>(args?: SelectSubset<T, SmmServiceFindFirstOrThrowArgs<ExtArgs>>): Prisma__SmmServiceClient<$Result.GetResult<Prisma.$SmmServicePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SmmServices that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmmServiceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SmmServices
     * const smmServices = await prisma.smmService.findMany()
     * 
     * // Get first 10 SmmServices
     * const smmServices = await prisma.smmService.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const smmServiceWithIdOnly = await prisma.smmService.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SmmServiceFindManyArgs>(args?: SelectSubset<T, SmmServiceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SmmServicePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SmmService.
     * @param {SmmServiceCreateArgs} args - Arguments to create a SmmService.
     * @example
     * // Create one SmmService
     * const SmmService = await prisma.smmService.create({
     *   data: {
     *     // ... data to create a SmmService
     *   }
     * })
     * 
     */
    create<T extends SmmServiceCreateArgs>(args: SelectSubset<T, SmmServiceCreateArgs<ExtArgs>>): Prisma__SmmServiceClient<$Result.GetResult<Prisma.$SmmServicePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SmmServices.
     * @param {SmmServiceCreateManyArgs} args - Arguments to create many SmmServices.
     * @example
     * // Create many SmmServices
     * const smmService = await prisma.smmService.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SmmServiceCreateManyArgs>(args?: SelectSubset<T, SmmServiceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SmmServices and returns the data saved in the database.
     * @param {SmmServiceCreateManyAndReturnArgs} args - Arguments to create many SmmServices.
     * @example
     * // Create many SmmServices
     * const smmService = await prisma.smmService.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SmmServices and only return the `id`
     * const smmServiceWithIdOnly = await prisma.smmService.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SmmServiceCreateManyAndReturnArgs>(args?: SelectSubset<T, SmmServiceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SmmServicePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SmmService.
     * @param {SmmServiceDeleteArgs} args - Arguments to delete one SmmService.
     * @example
     * // Delete one SmmService
     * const SmmService = await prisma.smmService.delete({
     *   where: {
     *     // ... filter to delete one SmmService
     *   }
     * })
     * 
     */
    delete<T extends SmmServiceDeleteArgs>(args: SelectSubset<T, SmmServiceDeleteArgs<ExtArgs>>): Prisma__SmmServiceClient<$Result.GetResult<Prisma.$SmmServicePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SmmService.
     * @param {SmmServiceUpdateArgs} args - Arguments to update one SmmService.
     * @example
     * // Update one SmmService
     * const smmService = await prisma.smmService.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SmmServiceUpdateArgs>(args: SelectSubset<T, SmmServiceUpdateArgs<ExtArgs>>): Prisma__SmmServiceClient<$Result.GetResult<Prisma.$SmmServicePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SmmServices.
     * @param {SmmServiceDeleteManyArgs} args - Arguments to filter SmmServices to delete.
     * @example
     * // Delete a few SmmServices
     * const { count } = await prisma.smmService.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SmmServiceDeleteManyArgs>(args?: SelectSubset<T, SmmServiceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SmmServices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmmServiceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SmmServices
     * const smmService = await prisma.smmService.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SmmServiceUpdateManyArgs>(args: SelectSubset<T, SmmServiceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SmmServices and returns the data updated in the database.
     * @param {SmmServiceUpdateManyAndReturnArgs} args - Arguments to update many SmmServices.
     * @example
     * // Update many SmmServices
     * const smmService = await prisma.smmService.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SmmServices and only return the `id`
     * const smmServiceWithIdOnly = await prisma.smmService.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SmmServiceUpdateManyAndReturnArgs>(args: SelectSubset<T, SmmServiceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SmmServicePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SmmService.
     * @param {SmmServiceUpsertArgs} args - Arguments to update or create a SmmService.
     * @example
     * // Update or create a SmmService
     * const smmService = await prisma.smmService.upsert({
     *   create: {
     *     // ... data to create a SmmService
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SmmService we want to update
     *   }
     * })
     */
    upsert<T extends SmmServiceUpsertArgs>(args: SelectSubset<T, SmmServiceUpsertArgs<ExtArgs>>): Prisma__SmmServiceClient<$Result.GetResult<Prisma.$SmmServicePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SmmServices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmmServiceCountArgs} args - Arguments to filter SmmServices to count.
     * @example
     * // Count the number of SmmServices
     * const count = await prisma.smmService.count({
     *   where: {
     *     // ... the filter for the SmmServices we want to count
     *   }
     * })
    **/
    count<T extends SmmServiceCountArgs>(
      args?: Subset<T, SmmServiceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SmmServiceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SmmService.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmmServiceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SmmServiceAggregateArgs>(args: Subset<T, SmmServiceAggregateArgs>): Prisma.PrismaPromise<GetSmmServiceAggregateType<T>>

    /**
     * Group by SmmService.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmmServiceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SmmServiceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SmmServiceGroupByArgs['orderBy'] }
        : { orderBy?: SmmServiceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SmmServiceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSmmServiceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SmmService model
   */
  readonly fields: SmmServiceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SmmService.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SmmServiceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    orders<T extends SmmService$ordersArgs<ExtArgs> = {}>(args?: Subset<T, SmmService$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SmmOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SmmService model
   */
  interface SmmServiceFieldRefs {
    readonly id: FieldRef<"SmmService", 'Int'>
    readonly sizzleServiceId: FieldRef<"SmmService", 'String'>
    readonly name: FieldRef<"SmmService", 'String'>
    readonly category: FieldRef<"SmmService", 'String'>
    readonly description: FieldRef<"SmmService", 'String'>
    readonly providerPrice: FieldRef<"SmmService", 'Float'>
    readonly sellingPrice: FieldRef<"SmmService", 'Float'>
    readonly minQuantity: FieldRef<"SmmService", 'Int'>
    readonly maxQuantity: FieldRef<"SmmService", 'Int'>
    readonly status: FieldRef<"SmmService", 'String'>
    readonly createdAt: FieldRef<"SmmService", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SmmService findUnique
   */
  export type SmmServiceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmService
     */
    select?: SmmServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmService
     */
    omit?: SmmServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmServiceInclude<ExtArgs> | null
    /**
     * Filter, which SmmService to fetch.
     */
    where: SmmServiceWhereUniqueInput
  }

  /**
   * SmmService findUniqueOrThrow
   */
  export type SmmServiceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmService
     */
    select?: SmmServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmService
     */
    omit?: SmmServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmServiceInclude<ExtArgs> | null
    /**
     * Filter, which SmmService to fetch.
     */
    where: SmmServiceWhereUniqueInput
  }

  /**
   * SmmService findFirst
   */
  export type SmmServiceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmService
     */
    select?: SmmServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmService
     */
    omit?: SmmServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmServiceInclude<ExtArgs> | null
    /**
     * Filter, which SmmService to fetch.
     */
    where?: SmmServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SmmServices to fetch.
     */
    orderBy?: SmmServiceOrderByWithRelationInput | SmmServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SmmServices.
     */
    cursor?: SmmServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SmmServices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SmmServices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SmmServices.
     */
    distinct?: SmmServiceScalarFieldEnum | SmmServiceScalarFieldEnum[]
  }

  /**
   * SmmService findFirstOrThrow
   */
  export type SmmServiceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmService
     */
    select?: SmmServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmService
     */
    omit?: SmmServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmServiceInclude<ExtArgs> | null
    /**
     * Filter, which SmmService to fetch.
     */
    where?: SmmServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SmmServices to fetch.
     */
    orderBy?: SmmServiceOrderByWithRelationInput | SmmServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SmmServices.
     */
    cursor?: SmmServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SmmServices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SmmServices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SmmServices.
     */
    distinct?: SmmServiceScalarFieldEnum | SmmServiceScalarFieldEnum[]
  }

  /**
   * SmmService findMany
   */
  export type SmmServiceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmService
     */
    select?: SmmServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmService
     */
    omit?: SmmServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmServiceInclude<ExtArgs> | null
    /**
     * Filter, which SmmServices to fetch.
     */
    where?: SmmServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SmmServices to fetch.
     */
    orderBy?: SmmServiceOrderByWithRelationInput | SmmServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SmmServices.
     */
    cursor?: SmmServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SmmServices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SmmServices.
     */
    skip?: number
    distinct?: SmmServiceScalarFieldEnum | SmmServiceScalarFieldEnum[]
  }

  /**
   * SmmService create
   */
  export type SmmServiceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmService
     */
    select?: SmmServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmService
     */
    omit?: SmmServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmServiceInclude<ExtArgs> | null
    /**
     * The data needed to create a SmmService.
     */
    data: XOR<SmmServiceCreateInput, SmmServiceUncheckedCreateInput>
  }

  /**
   * SmmService createMany
   */
  export type SmmServiceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SmmServices.
     */
    data: SmmServiceCreateManyInput | SmmServiceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SmmService createManyAndReturn
   */
  export type SmmServiceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmService
     */
    select?: SmmServiceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SmmService
     */
    omit?: SmmServiceOmit<ExtArgs> | null
    /**
     * The data used to create many SmmServices.
     */
    data: SmmServiceCreateManyInput | SmmServiceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SmmService update
   */
  export type SmmServiceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmService
     */
    select?: SmmServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmService
     */
    omit?: SmmServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmServiceInclude<ExtArgs> | null
    /**
     * The data needed to update a SmmService.
     */
    data: XOR<SmmServiceUpdateInput, SmmServiceUncheckedUpdateInput>
    /**
     * Choose, which SmmService to update.
     */
    where: SmmServiceWhereUniqueInput
  }

  /**
   * SmmService updateMany
   */
  export type SmmServiceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SmmServices.
     */
    data: XOR<SmmServiceUpdateManyMutationInput, SmmServiceUncheckedUpdateManyInput>
    /**
     * Filter which SmmServices to update
     */
    where?: SmmServiceWhereInput
    /**
     * Limit how many SmmServices to update.
     */
    limit?: number
  }

  /**
   * SmmService updateManyAndReturn
   */
  export type SmmServiceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmService
     */
    select?: SmmServiceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SmmService
     */
    omit?: SmmServiceOmit<ExtArgs> | null
    /**
     * The data used to update SmmServices.
     */
    data: XOR<SmmServiceUpdateManyMutationInput, SmmServiceUncheckedUpdateManyInput>
    /**
     * Filter which SmmServices to update
     */
    where?: SmmServiceWhereInput
    /**
     * Limit how many SmmServices to update.
     */
    limit?: number
  }

  /**
   * SmmService upsert
   */
  export type SmmServiceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmService
     */
    select?: SmmServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmService
     */
    omit?: SmmServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmServiceInclude<ExtArgs> | null
    /**
     * The filter to search for the SmmService to update in case it exists.
     */
    where: SmmServiceWhereUniqueInput
    /**
     * In case the SmmService found by the `where` argument doesn't exist, create a new SmmService with this data.
     */
    create: XOR<SmmServiceCreateInput, SmmServiceUncheckedCreateInput>
    /**
     * In case the SmmService was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SmmServiceUpdateInput, SmmServiceUncheckedUpdateInput>
  }

  /**
   * SmmService delete
   */
  export type SmmServiceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmService
     */
    select?: SmmServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmService
     */
    omit?: SmmServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmServiceInclude<ExtArgs> | null
    /**
     * Filter which SmmService to delete.
     */
    where: SmmServiceWhereUniqueInput
  }

  /**
   * SmmService deleteMany
   */
  export type SmmServiceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SmmServices to delete
     */
    where?: SmmServiceWhereInput
    /**
     * Limit how many SmmServices to delete.
     */
    limit?: number
  }

  /**
   * SmmService.orders
   */
  export type SmmService$ordersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmOrder
     */
    select?: SmmOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmOrder
     */
    omit?: SmmOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmOrderInclude<ExtArgs> | null
    where?: SmmOrderWhereInput
    orderBy?: SmmOrderOrderByWithRelationInput | SmmOrderOrderByWithRelationInput[]
    cursor?: SmmOrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SmmOrderScalarFieldEnum | SmmOrderScalarFieldEnum[]
  }

  /**
   * SmmService without action
   */
  export type SmmServiceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmService
     */
    select?: SmmServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmService
     */
    omit?: SmmServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmServiceInclude<ExtArgs> | null
  }


  /**
   * Model SmmOrder
   */

  export type AggregateSmmOrder = {
    _count: SmmOrderCountAggregateOutputType | null
    _avg: SmmOrderAvgAggregateOutputType | null
    _sum: SmmOrderSumAggregateOutputType | null
    _min: SmmOrderMinAggregateOutputType | null
    _max: SmmOrderMaxAggregateOutputType | null
  }

  export type SmmOrderAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    serviceId: number | null
    quantity: number | null
    amount: number | null
  }

  export type SmmOrderSumAggregateOutputType = {
    id: number | null
    userId: number | null
    serviceId: number | null
    quantity: number | null
    amount: number | null
  }

  export type SmmOrderMinAggregateOutputType = {
    id: number | null
    userId: number | null
    serviceId: number | null
    providerOrderId: string | null
    link: string | null
    quantity: number | null
    amount: number | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SmmOrderMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    serviceId: number | null
    providerOrderId: string | null
    link: string | null
    quantity: number | null
    amount: number | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SmmOrderCountAggregateOutputType = {
    id: number
    userId: number
    serviceId: number
    providerOrderId: number
    link: number
    quantity: number
    amount: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SmmOrderAvgAggregateInputType = {
    id?: true
    userId?: true
    serviceId?: true
    quantity?: true
    amount?: true
  }

  export type SmmOrderSumAggregateInputType = {
    id?: true
    userId?: true
    serviceId?: true
    quantity?: true
    amount?: true
  }

  export type SmmOrderMinAggregateInputType = {
    id?: true
    userId?: true
    serviceId?: true
    providerOrderId?: true
    link?: true
    quantity?: true
    amount?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SmmOrderMaxAggregateInputType = {
    id?: true
    userId?: true
    serviceId?: true
    providerOrderId?: true
    link?: true
    quantity?: true
    amount?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SmmOrderCountAggregateInputType = {
    id?: true
    userId?: true
    serviceId?: true
    providerOrderId?: true
    link?: true
    quantity?: true
    amount?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SmmOrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SmmOrder to aggregate.
     */
    where?: SmmOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SmmOrders to fetch.
     */
    orderBy?: SmmOrderOrderByWithRelationInput | SmmOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SmmOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SmmOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SmmOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SmmOrders
    **/
    _count?: true | SmmOrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SmmOrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SmmOrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SmmOrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SmmOrderMaxAggregateInputType
  }

  export type GetSmmOrderAggregateType<T extends SmmOrderAggregateArgs> = {
        [P in keyof T & keyof AggregateSmmOrder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSmmOrder[P]>
      : GetScalarType<T[P], AggregateSmmOrder[P]>
  }




  export type SmmOrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SmmOrderWhereInput
    orderBy?: SmmOrderOrderByWithAggregationInput | SmmOrderOrderByWithAggregationInput[]
    by: SmmOrderScalarFieldEnum[] | SmmOrderScalarFieldEnum
    having?: SmmOrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SmmOrderCountAggregateInputType | true
    _avg?: SmmOrderAvgAggregateInputType
    _sum?: SmmOrderSumAggregateInputType
    _min?: SmmOrderMinAggregateInputType
    _max?: SmmOrderMaxAggregateInputType
  }

  export type SmmOrderGroupByOutputType = {
    id: number
    userId: number
    serviceId: number
    providerOrderId: string | null
    link: string
    quantity: number
    amount: number
    status: string
    createdAt: Date
    updatedAt: Date
    _count: SmmOrderCountAggregateOutputType | null
    _avg: SmmOrderAvgAggregateOutputType | null
    _sum: SmmOrderSumAggregateOutputType | null
    _min: SmmOrderMinAggregateOutputType | null
    _max: SmmOrderMaxAggregateOutputType | null
  }

  type GetSmmOrderGroupByPayload<T extends SmmOrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SmmOrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SmmOrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SmmOrderGroupByOutputType[P]>
            : GetScalarType<T[P], SmmOrderGroupByOutputType[P]>
        }
      >
    >


  export type SmmOrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    serviceId?: boolean
    providerOrderId?: boolean
    link?: boolean
    quantity?: boolean
    amount?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    service?: boolean | SmmServiceDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["smmOrder"]>

  export type SmmOrderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    serviceId?: boolean
    providerOrderId?: boolean
    link?: boolean
    quantity?: boolean
    amount?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    service?: boolean | SmmServiceDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["smmOrder"]>

  export type SmmOrderSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    serviceId?: boolean
    providerOrderId?: boolean
    link?: boolean
    quantity?: boolean
    amount?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    service?: boolean | SmmServiceDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["smmOrder"]>

  export type SmmOrderSelectScalar = {
    id?: boolean
    userId?: boolean
    serviceId?: boolean
    providerOrderId?: boolean
    link?: boolean
    quantity?: boolean
    amount?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SmmOrderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "serviceId" | "providerOrderId" | "link" | "quantity" | "amount" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["smmOrder"]>
  export type SmmOrderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    service?: boolean | SmmServiceDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SmmOrderIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    service?: boolean | SmmServiceDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SmmOrderIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    service?: boolean | SmmServiceDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $SmmOrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SmmOrder"
    objects: {
      service: Prisma.$SmmServicePayload<ExtArgs>
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      serviceId: number
      providerOrderId: string | null
      link: string
      quantity: number
      amount: number
      status: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["smmOrder"]>
    composites: {}
  }

  type SmmOrderGetPayload<S extends boolean | null | undefined | SmmOrderDefaultArgs> = $Result.GetResult<Prisma.$SmmOrderPayload, S>

  type SmmOrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SmmOrderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SmmOrderCountAggregateInputType | true
    }

  export interface SmmOrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SmmOrder'], meta: { name: 'SmmOrder' } }
    /**
     * Find zero or one SmmOrder that matches the filter.
     * @param {SmmOrderFindUniqueArgs} args - Arguments to find a SmmOrder
     * @example
     * // Get one SmmOrder
     * const smmOrder = await prisma.smmOrder.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SmmOrderFindUniqueArgs>(args: SelectSubset<T, SmmOrderFindUniqueArgs<ExtArgs>>): Prisma__SmmOrderClient<$Result.GetResult<Prisma.$SmmOrderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SmmOrder that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SmmOrderFindUniqueOrThrowArgs} args - Arguments to find a SmmOrder
     * @example
     * // Get one SmmOrder
     * const smmOrder = await prisma.smmOrder.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SmmOrderFindUniqueOrThrowArgs>(args: SelectSubset<T, SmmOrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SmmOrderClient<$Result.GetResult<Prisma.$SmmOrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SmmOrder that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmmOrderFindFirstArgs} args - Arguments to find a SmmOrder
     * @example
     * // Get one SmmOrder
     * const smmOrder = await prisma.smmOrder.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SmmOrderFindFirstArgs>(args?: SelectSubset<T, SmmOrderFindFirstArgs<ExtArgs>>): Prisma__SmmOrderClient<$Result.GetResult<Prisma.$SmmOrderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SmmOrder that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmmOrderFindFirstOrThrowArgs} args - Arguments to find a SmmOrder
     * @example
     * // Get one SmmOrder
     * const smmOrder = await prisma.smmOrder.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SmmOrderFindFirstOrThrowArgs>(args?: SelectSubset<T, SmmOrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__SmmOrderClient<$Result.GetResult<Prisma.$SmmOrderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SmmOrders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmmOrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SmmOrders
     * const smmOrders = await prisma.smmOrder.findMany()
     * 
     * // Get first 10 SmmOrders
     * const smmOrders = await prisma.smmOrder.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const smmOrderWithIdOnly = await prisma.smmOrder.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SmmOrderFindManyArgs>(args?: SelectSubset<T, SmmOrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SmmOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SmmOrder.
     * @param {SmmOrderCreateArgs} args - Arguments to create a SmmOrder.
     * @example
     * // Create one SmmOrder
     * const SmmOrder = await prisma.smmOrder.create({
     *   data: {
     *     // ... data to create a SmmOrder
     *   }
     * })
     * 
     */
    create<T extends SmmOrderCreateArgs>(args: SelectSubset<T, SmmOrderCreateArgs<ExtArgs>>): Prisma__SmmOrderClient<$Result.GetResult<Prisma.$SmmOrderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SmmOrders.
     * @param {SmmOrderCreateManyArgs} args - Arguments to create many SmmOrders.
     * @example
     * // Create many SmmOrders
     * const smmOrder = await prisma.smmOrder.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SmmOrderCreateManyArgs>(args?: SelectSubset<T, SmmOrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SmmOrders and returns the data saved in the database.
     * @param {SmmOrderCreateManyAndReturnArgs} args - Arguments to create many SmmOrders.
     * @example
     * // Create many SmmOrders
     * const smmOrder = await prisma.smmOrder.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SmmOrders and only return the `id`
     * const smmOrderWithIdOnly = await prisma.smmOrder.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SmmOrderCreateManyAndReturnArgs>(args?: SelectSubset<T, SmmOrderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SmmOrderPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SmmOrder.
     * @param {SmmOrderDeleteArgs} args - Arguments to delete one SmmOrder.
     * @example
     * // Delete one SmmOrder
     * const SmmOrder = await prisma.smmOrder.delete({
     *   where: {
     *     // ... filter to delete one SmmOrder
     *   }
     * })
     * 
     */
    delete<T extends SmmOrderDeleteArgs>(args: SelectSubset<T, SmmOrderDeleteArgs<ExtArgs>>): Prisma__SmmOrderClient<$Result.GetResult<Prisma.$SmmOrderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SmmOrder.
     * @param {SmmOrderUpdateArgs} args - Arguments to update one SmmOrder.
     * @example
     * // Update one SmmOrder
     * const smmOrder = await prisma.smmOrder.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SmmOrderUpdateArgs>(args: SelectSubset<T, SmmOrderUpdateArgs<ExtArgs>>): Prisma__SmmOrderClient<$Result.GetResult<Prisma.$SmmOrderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SmmOrders.
     * @param {SmmOrderDeleteManyArgs} args - Arguments to filter SmmOrders to delete.
     * @example
     * // Delete a few SmmOrders
     * const { count } = await prisma.smmOrder.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SmmOrderDeleteManyArgs>(args?: SelectSubset<T, SmmOrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SmmOrders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmmOrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SmmOrders
     * const smmOrder = await prisma.smmOrder.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SmmOrderUpdateManyArgs>(args: SelectSubset<T, SmmOrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SmmOrders and returns the data updated in the database.
     * @param {SmmOrderUpdateManyAndReturnArgs} args - Arguments to update many SmmOrders.
     * @example
     * // Update many SmmOrders
     * const smmOrder = await prisma.smmOrder.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SmmOrders and only return the `id`
     * const smmOrderWithIdOnly = await prisma.smmOrder.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SmmOrderUpdateManyAndReturnArgs>(args: SelectSubset<T, SmmOrderUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SmmOrderPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SmmOrder.
     * @param {SmmOrderUpsertArgs} args - Arguments to update or create a SmmOrder.
     * @example
     * // Update or create a SmmOrder
     * const smmOrder = await prisma.smmOrder.upsert({
     *   create: {
     *     // ... data to create a SmmOrder
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SmmOrder we want to update
     *   }
     * })
     */
    upsert<T extends SmmOrderUpsertArgs>(args: SelectSubset<T, SmmOrderUpsertArgs<ExtArgs>>): Prisma__SmmOrderClient<$Result.GetResult<Prisma.$SmmOrderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SmmOrders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmmOrderCountArgs} args - Arguments to filter SmmOrders to count.
     * @example
     * // Count the number of SmmOrders
     * const count = await prisma.smmOrder.count({
     *   where: {
     *     // ... the filter for the SmmOrders we want to count
     *   }
     * })
    **/
    count<T extends SmmOrderCountArgs>(
      args?: Subset<T, SmmOrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SmmOrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SmmOrder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmmOrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SmmOrderAggregateArgs>(args: Subset<T, SmmOrderAggregateArgs>): Prisma.PrismaPromise<GetSmmOrderAggregateType<T>>

    /**
     * Group by SmmOrder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmmOrderGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SmmOrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SmmOrderGroupByArgs['orderBy'] }
        : { orderBy?: SmmOrderGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SmmOrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSmmOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SmmOrder model
   */
  readonly fields: SmmOrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SmmOrder.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SmmOrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    service<T extends SmmServiceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SmmServiceDefaultArgs<ExtArgs>>): Prisma__SmmServiceClient<$Result.GetResult<Prisma.$SmmServicePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SmmOrder model
   */
  interface SmmOrderFieldRefs {
    readonly id: FieldRef<"SmmOrder", 'Int'>
    readonly userId: FieldRef<"SmmOrder", 'Int'>
    readonly serviceId: FieldRef<"SmmOrder", 'Int'>
    readonly providerOrderId: FieldRef<"SmmOrder", 'String'>
    readonly link: FieldRef<"SmmOrder", 'String'>
    readonly quantity: FieldRef<"SmmOrder", 'Int'>
    readonly amount: FieldRef<"SmmOrder", 'Float'>
    readonly status: FieldRef<"SmmOrder", 'String'>
    readonly createdAt: FieldRef<"SmmOrder", 'DateTime'>
    readonly updatedAt: FieldRef<"SmmOrder", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SmmOrder findUnique
   */
  export type SmmOrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmOrder
     */
    select?: SmmOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmOrder
     */
    omit?: SmmOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmOrderInclude<ExtArgs> | null
    /**
     * Filter, which SmmOrder to fetch.
     */
    where: SmmOrderWhereUniqueInput
  }

  /**
   * SmmOrder findUniqueOrThrow
   */
  export type SmmOrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmOrder
     */
    select?: SmmOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmOrder
     */
    omit?: SmmOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmOrderInclude<ExtArgs> | null
    /**
     * Filter, which SmmOrder to fetch.
     */
    where: SmmOrderWhereUniqueInput
  }

  /**
   * SmmOrder findFirst
   */
  export type SmmOrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmOrder
     */
    select?: SmmOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmOrder
     */
    omit?: SmmOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmOrderInclude<ExtArgs> | null
    /**
     * Filter, which SmmOrder to fetch.
     */
    where?: SmmOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SmmOrders to fetch.
     */
    orderBy?: SmmOrderOrderByWithRelationInput | SmmOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SmmOrders.
     */
    cursor?: SmmOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SmmOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SmmOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SmmOrders.
     */
    distinct?: SmmOrderScalarFieldEnum | SmmOrderScalarFieldEnum[]
  }

  /**
   * SmmOrder findFirstOrThrow
   */
  export type SmmOrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmOrder
     */
    select?: SmmOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmOrder
     */
    omit?: SmmOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmOrderInclude<ExtArgs> | null
    /**
     * Filter, which SmmOrder to fetch.
     */
    where?: SmmOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SmmOrders to fetch.
     */
    orderBy?: SmmOrderOrderByWithRelationInput | SmmOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SmmOrders.
     */
    cursor?: SmmOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SmmOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SmmOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SmmOrders.
     */
    distinct?: SmmOrderScalarFieldEnum | SmmOrderScalarFieldEnum[]
  }

  /**
   * SmmOrder findMany
   */
  export type SmmOrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmOrder
     */
    select?: SmmOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmOrder
     */
    omit?: SmmOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmOrderInclude<ExtArgs> | null
    /**
     * Filter, which SmmOrders to fetch.
     */
    where?: SmmOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SmmOrders to fetch.
     */
    orderBy?: SmmOrderOrderByWithRelationInput | SmmOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SmmOrders.
     */
    cursor?: SmmOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SmmOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SmmOrders.
     */
    skip?: number
    distinct?: SmmOrderScalarFieldEnum | SmmOrderScalarFieldEnum[]
  }

  /**
   * SmmOrder create
   */
  export type SmmOrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmOrder
     */
    select?: SmmOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmOrder
     */
    omit?: SmmOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmOrderInclude<ExtArgs> | null
    /**
     * The data needed to create a SmmOrder.
     */
    data: XOR<SmmOrderCreateInput, SmmOrderUncheckedCreateInput>
  }

  /**
   * SmmOrder createMany
   */
  export type SmmOrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SmmOrders.
     */
    data: SmmOrderCreateManyInput | SmmOrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SmmOrder createManyAndReturn
   */
  export type SmmOrderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmOrder
     */
    select?: SmmOrderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SmmOrder
     */
    omit?: SmmOrderOmit<ExtArgs> | null
    /**
     * The data used to create many SmmOrders.
     */
    data: SmmOrderCreateManyInput | SmmOrderCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmOrderIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SmmOrder update
   */
  export type SmmOrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmOrder
     */
    select?: SmmOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmOrder
     */
    omit?: SmmOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmOrderInclude<ExtArgs> | null
    /**
     * The data needed to update a SmmOrder.
     */
    data: XOR<SmmOrderUpdateInput, SmmOrderUncheckedUpdateInput>
    /**
     * Choose, which SmmOrder to update.
     */
    where: SmmOrderWhereUniqueInput
  }

  /**
   * SmmOrder updateMany
   */
  export type SmmOrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SmmOrders.
     */
    data: XOR<SmmOrderUpdateManyMutationInput, SmmOrderUncheckedUpdateManyInput>
    /**
     * Filter which SmmOrders to update
     */
    where?: SmmOrderWhereInput
    /**
     * Limit how many SmmOrders to update.
     */
    limit?: number
  }

  /**
   * SmmOrder updateManyAndReturn
   */
  export type SmmOrderUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmOrder
     */
    select?: SmmOrderSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SmmOrder
     */
    omit?: SmmOrderOmit<ExtArgs> | null
    /**
     * The data used to update SmmOrders.
     */
    data: XOR<SmmOrderUpdateManyMutationInput, SmmOrderUncheckedUpdateManyInput>
    /**
     * Filter which SmmOrders to update
     */
    where?: SmmOrderWhereInput
    /**
     * Limit how many SmmOrders to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmOrderIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SmmOrder upsert
   */
  export type SmmOrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmOrder
     */
    select?: SmmOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmOrder
     */
    omit?: SmmOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmOrderInclude<ExtArgs> | null
    /**
     * The filter to search for the SmmOrder to update in case it exists.
     */
    where: SmmOrderWhereUniqueInput
    /**
     * In case the SmmOrder found by the `where` argument doesn't exist, create a new SmmOrder with this data.
     */
    create: XOR<SmmOrderCreateInput, SmmOrderUncheckedCreateInput>
    /**
     * In case the SmmOrder was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SmmOrderUpdateInput, SmmOrderUncheckedUpdateInput>
  }

  /**
   * SmmOrder delete
   */
  export type SmmOrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmOrder
     */
    select?: SmmOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmOrder
     */
    omit?: SmmOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmOrderInclude<ExtArgs> | null
    /**
     * Filter which SmmOrder to delete.
     */
    where: SmmOrderWhereUniqueInput
  }

  /**
   * SmmOrder deleteMany
   */
  export type SmmOrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SmmOrders to delete
     */
    where?: SmmOrderWhereInput
    /**
     * Limit how many SmmOrders to delete.
     */
    limit?: number
  }

  /**
   * SmmOrder without action
   */
  export type SmmOrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmmOrder
     */
    select?: SmmOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmmOrder
     */
    omit?: SmmOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmmOrderInclude<ExtArgs> | null
  }


  /**
   * Model Deposit
   */

  export type AggregateDeposit = {
    _count: DepositCountAggregateOutputType | null
    _avg: DepositAvgAggregateOutputType | null
    _sum: DepositSumAggregateOutputType | null
    _min: DepositMinAggregateOutputType | null
    _max: DepositMaxAggregateOutputType | null
  }

  export type DepositAvgAggregateOutputType = {
    userId: number | null
    amount: number | null
  }

  export type DepositSumAggregateOutputType = {
    userId: number | null
    amount: number | null
  }

  export type DepositMinAggregateOutputType = {
    userId: number | null
    amount: number | null
    transactionId: string | null
    receiptImage: string | null
    status: string | null
    createdAt: Date | null
    id: string | null
  }

  export type DepositMaxAggregateOutputType = {
    userId: number | null
    amount: number | null
    transactionId: string | null
    receiptImage: string | null
    status: string | null
    createdAt: Date | null
    id: string | null
  }

  export type DepositCountAggregateOutputType = {
    userId: number
    amount: number
    transactionId: number
    receiptImage: number
    status: number
    createdAt: number
    id: number
    _all: number
  }


  export type DepositAvgAggregateInputType = {
    userId?: true
    amount?: true
  }

  export type DepositSumAggregateInputType = {
    userId?: true
    amount?: true
  }

  export type DepositMinAggregateInputType = {
    userId?: true
    amount?: true
    transactionId?: true
    receiptImage?: true
    status?: true
    createdAt?: true
    id?: true
  }

  export type DepositMaxAggregateInputType = {
    userId?: true
    amount?: true
    transactionId?: true
    receiptImage?: true
    status?: true
    createdAt?: true
    id?: true
  }

  export type DepositCountAggregateInputType = {
    userId?: true
    amount?: true
    transactionId?: true
    receiptImage?: true
    status?: true
    createdAt?: true
    id?: true
    _all?: true
  }

  export type DepositAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Deposit to aggregate.
     */
    where?: DepositWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Deposits to fetch.
     */
    orderBy?: DepositOrderByWithRelationInput | DepositOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DepositWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Deposits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Deposits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Deposits
    **/
    _count?: true | DepositCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DepositAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DepositSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DepositMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DepositMaxAggregateInputType
  }

  export type GetDepositAggregateType<T extends DepositAggregateArgs> = {
        [P in keyof T & keyof AggregateDeposit]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDeposit[P]>
      : GetScalarType<T[P], AggregateDeposit[P]>
  }




  export type DepositGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DepositWhereInput
    orderBy?: DepositOrderByWithAggregationInput | DepositOrderByWithAggregationInput[]
    by: DepositScalarFieldEnum[] | DepositScalarFieldEnum
    having?: DepositScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DepositCountAggregateInputType | true
    _avg?: DepositAvgAggregateInputType
    _sum?: DepositSumAggregateInputType
    _min?: DepositMinAggregateInputType
    _max?: DepositMaxAggregateInputType
  }

  export type DepositGroupByOutputType = {
    userId: number
    amount: number
    transactionId: string
    receiptImage: string | null
    status: string
    createdAt: Date
    id: string
    _count: DepositCountAggregateOutputType | null
    _avg: DepositAvgAggregateOutputType | null
    _sum: DepositSumAggregateOutputType | null
    _min: DepositMinAggregateOutputType | null
    _max: DepositMaxAggregateOutputType | null
  }

  type GetDepositGroupByPayload<T extends DepositGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DepositGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DepositGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DepositGroupByOutputType[P]>
            : GetScalarType<T[P], DepositGroupByOutputType[P]>
        }
      >
    >


  export type DepositSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    amount?: boolean
    transactionId?: boolean
    receiptImage?: boolean
    status?: boolean
    createdAt?: boolean
    id?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["deposit"]>

  export type DepositSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    amount?: boolean
    transactionId?: boolean
    receiptImage?: boolean
    status?: boolean
    createdAt?: boolean
    id?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["deposit"]>

  export type DepositSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    amount?: boolean
    transactionId?: boolean
    receiptImage?: boolean
    status?: boolean
    createdAt?: boolean
    id?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["deposit"]>

  export type DepositSelectScalar = {
    userId?: boolean
    amount?: boolean
    transactionId?: boolean
    receiptImage?: boolean
    status?: boolean
    createdAt?: boolean
    id?: boolean
  }

  export type DepositOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"userId" | "amount" | "transactionId" | "receiptImage" | "status" | "createdAt" | "id", ExtArgs["result"]["deposit"]>
  export type DepositInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type DepositIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type DepositIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $DepositPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Deposit"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      userId: number
      amount: number
      transactionId: string
      receiptImage: string | null
      status: string
      createdAt: Date
      id: string
    }, ExtArgs["result"]["deposit"]>
    composites: {}
  }

  type DepositGetPayload<S extends boolean | null | undefined | DepositDefaultArgs> = $Result.GetResult<Prisma.$DepositPayload, S>

  type DepositCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DepositFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DepositCountAggregateInputType | true
    }

  export interface DepositDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Deposit'], meta: { name: 'Deposit' } }
    /**
     * Find zero or one Deposit that matches the filter.
     * @param {DepositFindUniqueArgs} args - Arguments to find a Deposit
     * @example
     * // Get one Deposit
     * const deposit = await prisma.deposit.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DepositFindUniqueArgs>(args: SelectSubset<T, DepositFindUniqueArgs<ExtArgs>>): Prisma__DepositClient<$Result.GetResult<Prisma.$DepositPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Deposit that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DepositFindUniqueOrThrowArgs} args - Arguments to find a Deposit
     * @example
     * // Get one Deposit
     * const deposit = await prisma.deposit.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DepositFindUniqueOrThrowArgs>(args: SelectSubset<T, DepositFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DepositClient<$Result.GetResult<Prisma.$DepositPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Deposit that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepositFindFirstArgs} args - Arguments to find a Deposit
     * @example
     * // Get one Deposit
     * const deposit = await prisma.deposit.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DepositFindFirstArgs>(args?: SelectSubset<T, DepositFindFirstArgs<ExtArgs>>): Prisma__DepositClient<$Result.GetResult<Prisma.$DepositPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Deposit that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepositFindFirstOrThrowArgs} args - Arguments to find a Deposit
     * @example
     * // Get one Deposit
     * const deposit = await prisma.deposit.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DepositFindFirstOrThrowArgs>(args?: SelectSubset<T, DepositFindFirstOrThrowArgs<ExtArgs>>): Prisma__DepositClient<$Result.GetResult<Prisma.$DepositPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Deposits that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepositFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Deposits
     * const deposits = await prisma.deposit.findMany()
     * 
     * // Get first 10 Deposits
     * const deposits = await prisma.deposit.findMany({ take: 10 })
     * 
     * // Only select the `userId`
     * const depositWithUserIdOnly = await prisma.deposit.findMany({ select: { userId: true } })
     * 
     */
    findMany<T extends DepositFindManyArgs>(args?: SelectSubset<T, DepositFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepositPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Deposit.
     * @param {DepositCreateArgs} args - Arguments to create a Deposit.
     * @example
     * // Create one Deposit
     * const Deposit = await prisma.deposit.create({
     *   data: {
     *     // ... data to create a Deposit
     *   }
     * })
     * 
     */
    create<T extends DepositCreateArgs>(args: SelectSubset<T, DepositCreateArgs<ExtArgs>>): Prisma__DepositClient<$Result.GetResult<Prisma.$DepositPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Deposits.
     * @param {DepositCreateManyArgs} args - Arguments to create many Deposits.
     * @example
     * // Create many Deposits
     * const deposit = await prisma.deposit.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DepositCreateManyArgs>(args?: SelectSubset<T, DepositCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Deposits and returns the data saved in the database.
     * @param {DepositCreateManyAndReturnArgs} args - Arguments to create many Deposits.
     * @example
     * // Create many Deposits
     * const deposit = await prisma.deposit.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Deposits and only return the `userId`
     * const depositWithUserIdOnly = await prisma.deposit.createManyAndReturn({
     *   select: { userId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DepositCreateManyAndReturnArgs>(args?: SelectSubset<T, DepositCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepositPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Deposit.
     * @param {DepositDeleteArgs} args - Arguments to delete one Deposit.
     * @example
     * // Delete one Deposit
     * const Deposit = await prisma.deposit.delete({
     *   where: {
     *     // ... filter to delete one Deposit
     *   }
     * })
     * 
     */
    delete<T extends DepositDeleteArgs>(args: SelectSubset<T, DepositDeleteArgs<ExtArgs>>): Prisma__DepositClient<$Result.GetResult<Prisma.$DepositPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Deposit.
     * @param {DepositUpdateArgs} args - Arguments to update one Deposit.
     * @example
     * // Update one Deposit
     * const deposit = await prisma.deposit.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DepositUpdateArgs>(args: SelectSubset<T, DepositUpdateArgs<ExtArgs>>): Prisma__DepositClient<$Result.GetResult<Prisma.$DepositPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Deposits.
     * @param {DepositDeleteManyArgs} args - Arguments to filter Deposits to delete.
     * @example
     * // Delete a few Deposits
     * const { count } = await prisma.deposit.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DepositDeleteManyArgs>(args?: SelectSubset<T, DepositDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Deposits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepositUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Deposits
     * const deposit = await prisma.deposit.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DepositUpdateManyArgs>(args: SelectSubset<T, DepositUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Deposits and returns the data updated in the database.
     * @param {DepositUpdateManyAndReturnArgs} args - Arguments to update many Deposits.
     * @example
     * // Update many Deposits
     * const deposit = await prisma.deposit.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Deposits and only return the `userId`
     * const depositWithUserIdOnly = await prisma.deposit.updateManyAndReturn({
     *   select: { userId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DepositUpdateManyAndReturnArgs>(args: SelectSubset<T, DepositUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepositPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Deposit.
     * @param {DepositUpsertArgs} args - Arguments to update or create a Deposit.
     * @example
     * // Update or create a Deposit
     * const deposit = await prisma.deposit.upsert({
     *   create: {
     *     // ... data to create a Deposit
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Deposit we want to update
     *   }
     * })
     */
    upsert<T extends DepositUpsertArgs>(args: SelectSubset<T, DepositUpsertArgs<ExtArgs>>): Prisma__DepositClient<$Result.GetResult<Prisma.$DepositPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Deposits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepositCountArgs} args - Arguments to filter Deposits to count.
     * @example
     * // Count the number of Deposits
     * const count = await prisma.deposit.count({
     *   where: {
     *     // ... the filter for the Deposits we want to count
     *   }
     * })
    **/
    count<T extends DepositCountArgs>(
      args?: Subset<T, DepositCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DepositCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Deposit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepositAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DepositAggregateArgs>(args: Subset<T, DepositAggregateArgs>): Prisma.PrismaPromise<GetDepositAggregateType<T>>

    /**
     * Group by Deposit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepositGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DepositGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DepositGroupByArgs['orderBy'] }
        : { orderBy?: DepositGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DepositGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDepositGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Deposit model
   */
  readonly fields: DepositFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Deposit.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DepositClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Deposit model
   */
  interface DepositFieldRefs {
    readonly userId: FieldRef<"Deposit", 'Int'>
    readonly amount: FieldRef<"Deposit", 'Float'>
    readonly transactionId: FieldRef<"Deposit", 'String'>
    readonly receiptImage: FieldRef<"Deposit", 'String'>
    readonly status: FieldRef<"Deposit", 'String'>
    readonly createdAt: FieldRef<"Deposit", 'DateTime'>
    readonly id: FieldRef<"Deposit", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Deposit findUnique
   */
  export type DepositFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deposit
     */
    select?: DepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deposit
     */
    omit?: DepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositInclude<ExtArgs> | null
    /**
     * Filter, which Deposit to fetch.
     */
    where: DepositWhereUniqueInput
  }

  /**
   * Deposit findUniqueOrThrow
   */
  export type DepositFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deposit
     */
    select?: DepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deposit
     */
    omit?: DepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositInclude<ExtArgs> | null
    /**
     * Filter, which Deposit to fetch.
     */
    where: DepositWhereUniqueInput
  }

  /**
   * Deposit findFirst
   */
  export type DepositFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deposit
     */
    select?: DepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deposit
     */
    omit?: DepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositInclude<ExtArgs> | null
    /**
     * Filter, which Deposit to fetch.
     */
    where?: DepositWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Deposits to fetch.
     */
    orderBy?: DepositOrderByWithRelationInput | DepositOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Deposits.
     */
    cursor?: DepositWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Deposits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Deposits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Deposits.
     */
    distinct?: DepositScalarFieldEnum | DepositScalarFieldEnum[]
  }

  /**
   * Deposit findFirstOrThrow
   */
  export type DepositFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deposit
     */
    select?: DepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deposit
     */
    omit?: DepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositInclude<ExtArgs> | null
    /**
     * Filter, which Deposit to fetch.
     */
    where?: DepositWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Deposits to fetch.
     */
    orderBy?: DepositOrderByWithRelationInput | DepositOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Deposits.
     */
    cursor?: DepositWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Deposits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Deposits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Deposits.
     */
    distinct?: DepositScalarFieldEnum | DepositScalarFieldEnum[]
  }

  /**
   * Deposit findMany
   */
  export type DepositFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deposit
     */
    select?: DepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deposit
     */
    omit?: DepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositInclude<ExtArgs> | null
    /**
     * Filter, which Deposits to fetch.
     */
    where?: DepositWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Deposits to fetch.
     */
    orderBy?: DepositOrderByWithRelationInput | DepositOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Deposits.
     */
    cursor?: DepositWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Deposits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Deposits.
     */
    skip?: number
    distinct?: DepositScalarFieldEnum | DepositScalarFieldEnum[]
  }

  /**
   * Deposit create
   */
  export type DepositCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deposit
     */
    select?: DepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deposit
     */
    omit?: DepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositInclude<ExtArgs> | null
    /**
     * The data needed to create a Deposit.
     */
    data: XOR<DepositCreateInput, DepositUncheckedCreateInput>
  }

  /**
   * Deposit createMany
   */
  export type DepositCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Deposits.
     */
    data: DepositCreateManyInput | DepositCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Deposit createManyAndReturn
   */
  export type DepositCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deposit
     */
    select?: DepositSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Deposit
     */
    omit?: DepositOmit<ExtArgs> | null
    /**
     * The data used to create many Deposits.
     */
    data: DepositCreateManyInput | DepositCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Deposit update
   */
  export type DepositUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deposit
     */
    select?: DepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deposit
     */
    omit?: DepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositInclude<ExtArgs> | null
    /**
     * The data needed to update a Deposit.
     */
    data: XOR<DepositUpdateInput, DepositUncheckedUpdateInput>
    /**
     * Choose, which Deposit to update.
     */
    where: DepositWhereUniqueInput
  }

  /**
   * Deposit updateMany
   */
  export type DepositUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Deposits.
     */
    data: XOR<DepositUpdateManyMutationInput, DepositUncheckedUpdateManyInput>
    /**
     * Filter which Deposits to update
     */
    where?: DepositWhereInput
    /**
     * Limit how many Deposits to update.
     */
    limit?: number
  }

  /**
   * Deposit updateManyAndReturn
   */
  export type DepositUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deposit
     */
    select?: DepositSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Deposit
     */
    omit?: DepositOmit<ExtArgs> | null
    /**
     * The data used to update Deposits.
     */
    data: XOR<DepositUpdateManyMutationInput, DepositUncheckedUpdateManyInput>
    /**
     * Filter which Deposits to update
     */
    where?: DepositWhereInput
    /**
     * Limit how many Deposits to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Deposit upsert
   */
  export type DepositUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deposit
     */
    select?: DepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deposit
     */
    omit?: DepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositInclude<ExtArgs> | null
    /**
     * The filter to search for the Deposit to update in case it exists.
     */
    where: DepositWhereUniqueInput
    /**
     * In case the Deposit found by the `where` argument doesn't exist, create a new Deposit with this data.
     */
    create: XOR<DepositCreateInput, DepositUncheckedCreateInput>
    /**
     * In case the Deposit was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DepositUpdateInput, DepositUncheckedUpdateInput>
  }

  /**
   * Deposit delete
   */
  export type DepositDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deposit
     */
    select?: DepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deposit
     */
    omit?: DepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositInclude<ExtArgs> | null
    /**
     * Filter which Deposit to delete.
     */
    where: DepositWhereUniqueInput
  }

  /**
   * Deposit deleteMany
   */
  export type DepositDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Deposits to delete
     */
    where?: DepositWhereInput
    /**
     * Limit how many Deposits to delete.
     */
    limit?: number
  }

  /**
   * Deposit without action
   */
  export type DepositDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deposit
     */
    select?: DepositSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deposit
     */
    omit?: DepositOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepositInclude<ExtArgs> | null
  }


  /**
   * Model DigitalAccount
   */

  export type AggregateDigitalAccount = {
    _count: DigitalAccountCountAggregateOutputType | null
    _avg: DigitalAccountAvgAggregateOutputType | null
    _sum: DigitalAccountSumAggregateOutputType | null
    _min: DigitalAccountMinAggregateOutputType | null
    _max: DigitalAccountMaxAggregateOutputType | null
  }

  export type DigitalAccountAvgAggregateOutputType = {
    id: number | null
    price: number | null
    buyerId: number | null
  }

  export type DigitalAccountSumAggregateOutputType = {
    id: number | null
    price: number | null
    buyerId: number | null
  }

  export type DigitalAccountMinAggregateOutputType = {
    id: number | null
    platform: string | null
    accountType: string | null
    description: string | null
    price: number | null
    credentials: string | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
    buyerId: number | null
    soldAt: Date | null
  }

  export type DigitalAccountMaxAggregateOutputType = {
    id: number | null
    platform: string | null
    accountType: string | null
    description: string | null
    price: number | null
    credentials: string | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
    buyerId: number | null
    soldAt: Date | null
  }

  export type DigitalAccountCountAggregateOutputType = {
    id: number
    platform: number
    accountType: number
    description: number
    price: number
    credentials: number
    status: number
    createdAt: number
    updatedAt: number
    buyerId: number
    soldAt: number
    _all: number
  }


  export type DigitalAccountAvgAggregateInputType = {
    id?: true
    price?: true
    buyerId?: true
  }

  export type DigitalAccountSumAggregateInputType = {
    id?: true
    price?: true
    buyerId?: true
  }

  export type DigitalAccountMinAggregateInputType = {
    id?: true
    platform?: true
    accountType?: true
    description?: true
    price?: true
    credentials?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    buyerId?: true
    soldAt?: true
  }

  export type DigitalAccountMaxAggregateInputType = {
    id?: true
    platform?: true
    accountType?: true
    description?: true
    price?: true
    credentials?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    buyerId?: true
    soldAt?: true
  }

  export type DigitalAccountCountAggregateInputType = {
    id?: true
    platform?: true
    accountType?: true
    description?: true
    price?: true
    credentials?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    buyerId?: true
    soldAt?: true
    _all?: true
  }

  export type DigitalAccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DigitalAccount to aggregate.
     */
    where?: DigitalAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DigitalAccounts to fetch.
     */
    orderBy?: DigitalAccountOrderByWithRelationInput | DigitalAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DigitalAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DigitalAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DigitalAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DigitalAccounts
    **/
    _count?: true | DigitalAccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DigitalAccountAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DigitalAccountSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DigitalAccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DigitalAccountMaxAggregateInputType
  }

  export type GetDigitalAccountAggregateType<T extends DigitalAccountAggregateArgs> = {
        [P in keyof T & keyof AggregateDigitalAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDigitalAccount[P]>
      : GetScalarType<T[P], AggregateDigitalAccount[P]>
  }




  export type DigitalAccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DigitalAccountWhereInput
    orderBy?: DigitalAccountOrderByWithAggregationInput | DigitalAccountOrderByWithAggregationInput[]
    by: DigitalAccountScalarFieldEnum[] | DigitalAccountScalarFieldEnum
    having?: DigitalAccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DigitalAccountCountAggregateInputType | true
    _avg?: DigitalAccountAvgAggregateInputType
    _sum?: DigitalAccountSumAggregateInputType
    _min?: DigitalAccountMinAggregateInputType
    _max?: DigitalAccountMaxAggregateInputType
  }

  export type DigitalAccountGroupByOutputType = {
    id: number
    platform: string
    accountType: string
    description: string | null
    price: number
    credentials: string
    status: string
    createdAt: Date
    updatedAt: Date
    buyerId: number | null
    soldAt: Date | null
    _count: DigitalAccountCountAggregateOutputType | null
    _avg: DigitalAccountAvgAggregateOutputType | null
    _sum: DigitalAccountSumAggregateOutputType | null
    _min: DigitalAccountMinAggregateOutputType | null
    _max: DigitalAccountMaxAggregateOutputType | null
  }

  type GetDigitalAccountGroupByPayload<T extends DigitalAccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DigitalAccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DigitalAccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DigitalAccountGroupByOutputType[P]>
            : GetScalarType<T[P], DigitalAccountGroupByOutputType[P]>
        }
      >
    >


  export type DigitalAccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    platform?: boolean
    accountType?: boolean
    description?: boolean
    price?: boolean
    credentials?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    buyerId?: boolean
    soldAt?: boolean
    buyer?: boolean | DigitalAccount$buyerArgs<ExtArgs>
  }, ExtArgs["result"]["digitalAccount"]>

  export type DigitalAccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    platform?: boolean
    accountType?: boolean
    description?: boolean
    price?: boolean
    credentials?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    buyerId?: boolean
    soldAt?: boolean
    buyer?: boolean | DigitalAccount$buyerArgs<ExtArgs>
  }, ExtArgs["result"]["digitalAccount"]>

  export type DigitalAccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    platform?: boolean
    accountType?: boolean
    description?: boolean
    price?: boolean
    credentials?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    buyerId?: boolean
    soldAt?: boolean
    buyer?: boolean | DigitalAccount$buyerArgs<ExtArgs>
  }, ExtArgs["result"]["digitalAccount"]>

  export type DigitalAccountSelectScalar = {
    id?: boolean
    platform?: boolean
    accountType?: boolean
    description?: boolean
    price?: boolean
    credentials?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    buyerId?: boolean
    soldAt?: boolean
  }

  export type DigitalAccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "platform" | "accountType" | "description" | "price" | "credentials" | "status" | "createdAt" | "updatedAt" | "buyerId" | "soldAt", ExtArgs["result"]["digitalAccount"]>
  export type DigitalAccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    buyer?: boolean | DigitalAccount$buyerArgs<ExtArgs>
  }
  export type DigitalAccountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    buyer?: boolean | DigitalAccount$buyerArgs<ExtArgs>
  }
  export type DigitalAccountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    buyer?: boolean | DigitalAccount$buyerArgs<ExtArgs>
  }

  export type $DigitalAccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DigitalAccount"
    objects: {
      buyer: Prisma.$UserPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      platform: string
      accountType: string
      description: string | null
      price: number
      credentials: string
      status: string
      createdAt: Date
      updatedAt: Date
      buyerId: number | null
      soldAt: Date | null
    }, ExtArgs["result"]["digitalAccount"]>
    composites: {}
  }

  type DigitalAccountGetPayload<S extends boolean | null | undefined | DigitalAccountDefaultArgs> = $Result.GetResult<Prisma.$DigitalAccountPayload, S>

  type DigitalAccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DigitalAccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DigitalAccountCountAggregateInputType | true
    }

  export interface DigitalAccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DigitalAccount'], meta: { name: 'DigitalAccount' } }
    /**
     * Find zero or one DigitalAccount that matches the filter.
     * @param {DigitalAccountFindUniqueArgs} args - Arguments to find a DigitalAccount
     * @example
     * // Get one DigitalAccount
     * const digitalAccount = await prisma.digitalAccount.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DigitalAccountFindUniqueArgs>(args: SelectSubset<T, DigitalAccountFindUniqueArgs<ExtArgs>>): Prisma__DigitalAccountClient<$Result.GetResult<Prisma.$DigitalAccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DigitalAccount that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DigitalAccountFindUniqueOrThrowArgs} args - Arguments to find a DigitalAccount
     * @example
     * // Get one DigitalAccount
     * const digitalAccount = await prisma.digitalAccount.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DigitalAccountFindUniqueOrThrowArgs>(args: SelectSubset<T, DigitalAccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DigitalAccountClient<$Result.GetResult<Prisma.$DigitalAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DigitalAccount that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DigitalAccountFindFirstArgs} args - Arguments to find a DigitalAccount
     * @example
     * // Get one DigitalAccount
     * const digitalAccount = await prisma.digitalAccount.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DigitalAccountFindFirstArgs>(args?: SelectSubset<T, DigitalAccountFindFirstArgs<ExtArgs>>): Prisma__DigitalAccountClient<$Result.GetResult<Prisma.$DigitalAccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DigitalAccount that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DigitalAccountFindFirstOrThrowArgs} args - Arguments to find a DigitalAccount
     * @example
     * // Get one DigitalAccount
     * const digitalAccount = await prisma.digitalAccount.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DigitalAccountFindFirstOrThrowArgs>(args?: SelectSubset<T, DigitalAccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__DigitalAccountClient<$Result.GetResult<Prisma.$DigitalAccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DigitalAccounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DigitalAccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DigitalAccounts
     * const digitalAccounts = await prisma.digitalAccount.findMany()
     * 
     * // Get first 10 DigitalAccounts
     * const digitalAccounts = await prisma.digitalAccount.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const digitalAccountWithIdOnly = await prisma.digitalAccount.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DigitalAccountFindManyArgs>(args?: SelectSubset<T, DigitalAccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DigitalAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DigitalAccount.
     * @param {DigitalAccountCreateArgs} args - Arguments to create a DigitalAccount.
     * @example
     * // Create one DigitalAccount
     * const DigitalAccount = await prisma.digitalAccount.create({
     *   data: {
     *     // ... data to create a DigitalAccount
     *   }
     * })
     * 
     */
    create<T extends DigitalAccountCreateArgs>(args: SelectSubset<T, DigitalAccountCreateArgs<ExtArgs>>): Prisma__DigitalAccountClient<$Result.GetResult<Prisma.$DigitalAccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DigitalAccounts.
     * @param {DigitalAccountCreateManyArgs} args - Arguments to create many DigitalAccounts.
     * @example
     * // Create many DigitalAccounts
     * const digitalAccount = await prisma.digitalAccount.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DigitalAccountCreateManyArgs>(args?: SelectSubset<T, DigitalAccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DigitalAccounts and returns the data saved in the database.
     * @param {DigitalAccountCreateManyAndReturnArgs} args - Arguments to create many DigitalAccounts.
     * @example
     * // Create many DigitalAccounts
     * const digitalAccount = await prisma.digitalAccount.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DigitalAccounts and only return the `id`
     * const digitalAccountWithIdOnly = await prisma.digitalAccount.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DigitalAccountCreateManyAndReturnArgs>(args?: SelectSubset<T, DigitalAccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DigitalAccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DigitalAccount.
     * @param {DigitalAccountDeleteArgs} args - Arguments to delete one DigitalAccount.
     * @example
     * // Delete one DigitalAccount
     * const DigitalAccount = await prisma.digitalAccount.delete({
     *   where: {
     *     // ... filter to delete one DigitalAccount
     *   }
     * })
     * 
     */
    delete<T extends DigitalAccountDeleteArgs>(args: SelectSubset<T, DigitalAccountDeleteArgs<ExtArgs>>): Prisma__DigitalAccountClient<$Result.GetResult<Prisma.$DigitalAccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DigitalAccount.
     * @param {DigitalAccountUpdateArgs} args - Arguments to update one DigitalAccount.
     * @example
     * // Update one DigitalAccount
     * const digitalAccount = await prisma.digitalAccount.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DigitalAccountUpdateArgs>(args: SelectSubset<T, DigitalAccountUpdateArgs<ExtArgs>>): Prisma__DigitalAccountClient<$Result.GetResult<Prisma.$DigitalAccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DigitalAccounts.
     * @param {DigitalAccountDeleteManyArgs} args - Arguments to filter DigitalAccounts to delete.
     * @example
     * // Delete a few DigitalAccounts
     * const { count } = await prisma.digitalAccount.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DigitalAccountDeleteManyArgs>(args?: SelectSubset<T, DigitalAccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DigitalAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DigitalAccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DigitalAccounts
     * const digitalAccount = await prisma.digitalAccount.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DigitalAccountUpdateManyArgs>(args: SelectSubset<T, DigitalAccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DigitalAccounts and returns the data updated in the database.
     * @param {DigitalAccountUpdateManyAndReturnArgs} args - Arguments to update many DigitalAccounts.
     * @example
     * // Update many DigitalAccounts
     * const digitalAccount = await prisma.digitalAccount.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DigitalAccounts and only return the `id`
     * const digitalAccountWithIdOnly = await prisma.digitalAccount.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DigitalAccountUpdateManyAndReturnArgs>(args: SelectSubset<T, DigitalAccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DigitalAccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DigitalAccount.
     * @param {DigitalAccountUpsertArgs} args - Arguments to update or create a DigitalAccount.
     * @example
     * // Update or create a DigitalAccount
     * const digitalAccount = await prisma.digitalAccount.upsert({
     *   create: {
     *     // ... data to create a DigitalAccount
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DigitalAccount we want to update
     *   }
     * })
     */
    upsert<T extends DigitalAccountUpsertArgs>(args: SelectSubset<T, DigitalAccountUpsertArgs<ExtArgs>>): Prisma__DigitalAccountClient<$Result.GetResult<Prisma.$DigitalAccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DigitalAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DigitalAccountCountArgs} args - Arguments to filter DigitalAccounts to count.
     * @example
     * // Count the number of DigitalAccounts
     * const count = await prisma.digitalAccount.count({
     *   where: {
     *     // ... the filter for the DigitalAccounts we want to count
     *   }
     * })
    **/
    count<T extends DigitalAccountCountArgs>(
      args?: Subset<T, DigitalAccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DigitalAccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DigitalAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DigitalAccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DigitalAccountAggregateArgs>(args: Subset<T, DigitalAccountAggregateArgs>): Prisma.PrismaPromise<GetDigitalAccountAggregateType<T>>

    /**
     * Group by DigitalAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DigitalAccountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DigitalAccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DigitalAccountGroupByArgs['orderBy'] }
        : { orderBy?: DigitalAccountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DigitalAccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDigitalAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DigitalAccount model
   */
  readonly fields: DigitalAccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DigitalAccount.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DigitalAccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    buyer<T extends DigitalAccount$buyerArgs<ExtArgs> = {}>(args?: Subset<T, DigitalAccount$buyerArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DigitalAccount model
   */
  interface DigitalAccountFieldRefs {
    readonly id: FieldRef<"DigitalAccount", 'Int'>
    readonly platform: FieldRef<"DigitalAccount", 'String'>
    readonly accountType: FieldRef<"DigitalAccount", 'String'>
    readonly description: FieldRef<"DigitalAccount", 'String'>
    readonly price: FieldRef<"DigitalAccount", 'Float'>
    readonly credentials: FieldRef<"DigitalAccount", 'String'>
    readonly status: FieldRef<"DigitalAccount", 'String'>
    readonly createdAt: FieldRef<"DigitalAccount", 'DateTime'>
    readonly updatedAt: FieldRef<"DigitalAccount", 'DateTime'>
    readonly buyerId: FieldRef<"DigitalAccount", 'Int'>
    readonly soldAt: FieldRef<"DigitalAccount", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DigitalAccount findUnique
   */
  export type DigitalAccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DigitalAccount
     */
    select?: DigitalAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DigitalAccount
     */
    omit?: DigitalAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DigitalAccountInclude<ExtArgs> | null
    /**
     * Filter, which DigitalAccount to fetch.
     */
    where: DigitalAccountWhereUniqueInput
  }

  /**
   * DigitalAccount findUniqueOrThrow
   */
  export type DigitalAccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DigitalAccount
     */
    select?: DigitalAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DigitalAccount
     */
    omit?: DigitalAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DigitalAccountInclude<ExtArgs> | null
    /**
     * Filter, which DigitalAccount to fetch.
     */
    where: DigitalAccountWhereUniqueInput
  }

  /**
   * DigitalAccount findFirst
   */
  export type DigitalAccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DigitalAccount
     */
    select?: DigitalAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DigitalAccount
     */
    omit?: DigitalAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DigitalAccountInclude<ExtArgs> | null
    /**
     * Filter, which DigitalAccount to fetch.
     */
    where?: DigitalAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DigitalAccounts to fetch.
     */
    orderBy?: DigitalAccountOrderByWithRelationInput | DigitalAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DigitalAccounts.
     */
    cursor?: DigitalAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DigitalAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DigitalAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DigitalAccounts.
     */
    distinct?: DigitalAccountScalarFieldEnum | DigitalAccountScalarFieldEnum[]
  }

  /**
   * DigitalAccount findFirstOrThrow
   */
  export type DigitalAccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DigitalAccount
     */
    select?: DigitalAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DigitalAccount
     */
    omit?: DigitalAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DigitalAccountInclude<ExtArgs> | null
    /**
     * Filter, which DigitalAccount to fetch.
     */
    where?: DigitalAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DigitalAccounts to fetch.
     */
    orderBy?: DigitalAccountOrderByWithRelationInput | DigitalAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DigitalAccounts.
     */
    cursor?: DigitalAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DigitalAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DigitalAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DigitalAccounts.
     */
    distinct?: DigitalAccountScalarFieldEnum | DigitalAccountScalarFieldEnum[]
  }

  /**
   * DigitalAccount findMany
   */
  export type DigitalAccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DigitalAccount
     */
    select?: DigitalAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DigitalAccount
     */
    omit?: DigitalAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DigitalAccountInclude<ExtArgs> | null
    /**
     * Filter, which DigitalAccounts to fetch.
     */
    where?: DigitalAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DigitalAccounts to fetch.
     */
    orderBy?: DigitalAccountOrderByWithRelationInput | DigitalAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DigitalAccounts.
     */
    cursor?: DigitalAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DigitalAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DigitalAccounts.
     */
    skip?: number
    distinct?: DigitalAccountScalarFieldEnum | DigitalAccountScalarFieldEnum[]
  }

  /**
   * DigitalAccount create
   */
  export type DigitalAccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DigitalAccount
     */
    select?: DigitalAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DigitalAccount
     */
    omit?: DigitalAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DigitalAccountInclude<ExtArgs> | null
    /**
     * The data needed to create a DigitalAccount.
     */
    data: XOR<DigitalAccountCreateInput, DigitalAccountUncheckedCreateInput>
  }

  /**
   * DigitalAccount createMany
   */
  export type DigitalAccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DigitalAccounts.
     */
    data: DigitalAccountCreateManyInput | DigitalAccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DigitalAccount createManyAndReturn
   */
  export type DigitalAccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DigitalAccount
     */
    select?: DigitalAccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DigitalAccount
     */
    omit?: DigitalAccountOmit<ExtArgs> | null
    /**
     * The data used to create many DigitalAccounts.
     */
    data: DigitalAccountCreateManyInput | DigitalAccountCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DigitalAccountIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DigitalAccount update
   */
  export type DigitalAccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DigitalAccount
     */
    select?: DigitalAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DigitalAccount
     */
    omit?: DigitalAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DigitalAccountInclude<ExtArgs> | null
    /**
     * The data needed to update a DigitalAccount.
     */
    data: XOR<DigitalAccountUpdateInput, DigitalAccountUncheckedUpdateInput>
    /**
     * Choose, which DigitalAccount to update.
     */
    where: DigitalAccountWhereUniqueInput
  }

  /**
   * DigitalAccount updateMany
   */
  export type DigitalAccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DigitalAccounts.
     */
    data: XOR<DigitalAccountUpdateManyMutationInput, DigitalAccountUncheckedUpdateManyInput>
    /**
     * Filter which DigitalAccounts to update
     */
    where?: DigitalAccountWhereInput
    /**
     * Limit how many DigitalAccounts to update.
     */
    limit?: number
  }

  /**
   * DigitalAccount updateManyAndReturn
   */
  export type DigitalAccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DigitalAccount
     */
    select?: DigitalAccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DigitalAccount
     */
    omit?: DigitalAccountOmit<ExtArgs> | null
    /**
     * The data used to update DigitalAccounts.
     */
    data: XOR<DigitalAccountUpdateManyMutationInput, DigitalAccountUncheckedUpdateManyInput>
    /**
     * Filter which DigitalAccounts to update
     */
    where?: DigitalAccountWhereInput
    /**
     * Limit how many DigitalAccounts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DigitalAccountIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DigitalAccount upsert
   */
  export type DigitalAccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DigitalAccount
     */
    select?: DigitalAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DigitalAccount
     */
    omit?: DigitalAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DigitalAccountInclude<ExtArgs> | null
    /**
     * The filter to search for the DigitalAccount to update in case it exists.
     */
    where: DigitalAccountWhereUniqueInput
    /**
     * In case the DigitalAccount found by the `where` argument doesn't exist, create a new DigitalAccount with this data.
     */
    create: XOR<DigitalAccountCreateInput, DigitalAccountUncheckedCreateInput>
    /**
     * In case the DigitalAccount was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DigitalAccountUpdateInput, DigitalAccountUncheckedUpdateInput>
  }

  /**
   * DigitalAccount delete
   */
  export type DigitalAccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DigitalAccount
     */
    select?: DigitalAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DigitalAccount
     */
    omit?: DigitalAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DigitalAccountInclude<ExtArgs> | null
    /**
     * Filter which DigitalAccount to delete.
     */
    where: DigitalAccountWhereUniqueInput
  }

  /**
   * DigitalAccount deleteMany
   */
  export type DigitalAccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DigitalAccounts to delete
     */
    where?: DigitalAccountWhereInput
    /**
     * Limit how many DigitalAccounts to delete.
     */
    limit?: number
  }

  /**
   * DigitalAccount.buyer
   */
  export type DigitalAccount$buyerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * DigitalAccount without action
   */
  export type DigitalAccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DigitalAccount
     */
    select?: DigitalAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DigitalAccount
     */
    omit?: DigitalAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DigitalAccountInclude<ExtArgs> | null
  }


  /**
   * Model WalletTransaction
   */

  export type AggregateWalletTransaction = {
    _count: WalletTransactionCountAggregateOutputType | null
    _avg: WalletTransactionAvgAggregateOutputType | null
    _sum: WalletTransactionSumAggregateOutputType | null
    _min: WalletTransactionMinAggregateOutputType | null
    _max: WalletTransactionMaxAggregateOutputType | null
  }

  export type WalletTransactionAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    amount: number | null
  }

  export type WalletTransactionSumAggregateOutputType = {
    id: number | null
    userId: number | null
    amount: number | null
  }

  export type WalletTransactionMinAggregateOutputType = {
    id: number | null
    userId: number | null
    amount: number | null
    type: string | null
    reference: string | null
    description: string | null
    createdAt: Date | null
  }

  export type WalletTransactionMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    amount: number | null
    type: string | null
    reference: string | null
    description: string | null
    createdAt: Date | null
  }

  export type WalletTransactionCountAggregateOutputType = {
    id: number
    userId: number
    amount: number
    type: number
    reference: number
    description: number
    createdAt: number
    _all: number
  }


  export type WalletTransactionAvgAggregateInputType = {
    id?: true
    userId?: true
    amount?: true
  }

  export type WalletTransactionSumAggregateInputType = {
    id?: true
    userId?: true
    amount?: true
  }

  export type WalletTransactionMinAggregateInputType = {
    id?: true
    userId?: true
    amount?: true
    type?: true
    reference?: true
    description?: true
    createdAt?: true
  }

  export type WalletTransactionMaxAggregateInputType = {
    id?: true
    userId?: true
    amount?: true
    type?: true
    reference?: true
    description?: true
    createdAt?: true
  }

  export type WalletTransactionCountAggregateInputType = {
    id?: true
    userId?: true
    amount?: true
    type?: true
    reference?: true
    description?: true
    createdAt?: true
    _all?: true
  }

  export type WalletTransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WalletTransaction to aggregate.
     */
    where?: WalletTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WalletTransactions to fetch.
     */
    orderBy?: WalletTransactionOrderByWithRelationInput | WalletTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WalletTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WalletTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WalletTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WalletTransactions
    **/
    _count?: true | WalletTransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WalletTransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WalletTransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WalletTransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WalletTransactionMaxAggregateInputType
  }

  export type GetWalletTransactionAggregateType<T extends WalletTransactionAggregateArgs> = {
        [P in keyof T & keyof AggregateWalletTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWalletTransaction[P]>
      : GetScalarType<T[P], AggregateWalletTransaction[P]>
  }




  export type WalletTransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WalletTransactionWhereInput
    orderBy?: WalletTransactionOrderByWithAggregationInput | WalletTransactionOrderByWithAggregationInput[]
    by: WalletTransactionScalarFieldEnum[] | WalletTransactionScalarFieldEnum
    having?: WalletTransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WalletTransactionCountAggregateInputType | true
    _avg?: WalletTransactionAvgAggregateInputType
    _sum?: WalletTransactionSumAggregateInputType
    _min?: WalletTransactionMinAggregateInputType
    _max?: WalletTransactionMaxAggregateInputType
  }

  export type WalletTransactionGroupByOutputType = {
    id: number
    userId: number
    amount: number
    type: string
    reference: string | null
    description: string
    createdAt: Date
    _count: WalletTransactionCountAggregateOutputType | null
    _avg: WalletTransactionAvgAggregateOutputType | null
    _sum: WalletTransactionSumAggregateOutputType | null
    _min: WalletTransactionMinAggregateOutputType | null
    _max: WalletTransactionMaxAggregateOutputType | null
  }

  type GetWalletTransactionGroupByPayload<T extends WalletTransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WalletTransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WalletTransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WalletTransactionGroupByOutputType[P]>
            : GetScalarType<T[P], WalletTransactionGroupByOutputType[P]>
        }
      >
    >


  export type WalletTransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    amount?: boolean
    type?: boolean
    reference?: boolean
    description?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["walletTransaction"]>

  export type WalletTransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    amount?: boolean
    type?: boolean
    reference?: boolean
    description?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["walletTransaction"]>

  export type WalletTransactionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    amount?: boolean
    type?: boolean
    reference?: boolean
    description?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["walletTransaction"]>

  export type WalletTransactionSelectScalar = {
    id?: boolean
    userId?: boolean
    amount?: boolean
    type?: boolean
    reference?: boolean
    description?: boolean
    createdAt?: boolean
  }

  export type WalletTransactionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "amount" | "type" | "reference" | "description" | "createdAt", ExtArgs["result"]["walletTransaction"]>
  export type WalletTransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type WalletTransactionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type WalletTransactionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $WalletTransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WalletTransaction"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      amount: number
      type: string
      reference: string | null
      description: string
      createdAt: Date
    }, ExtArgs["result"]["walletTransaction"]>
    composites: {}
  }

  type WalletTransactionGetPayload<S extends boolean | null | undefined | WalletTransactionDefaultArgs> = $Result.GetResult<Prisma.$WalletTransactionPayload, S>

  type WalletTransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WalletTransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WalletTransactionCountAggregateInputType | true
    }

  export interface WalletTransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WalletTransaction'], meta: { name: 'WalletTransaction' } }
    /**
     * Find zero or one WalletTransaction that matches the filter.
     * @param {WalletTransactionFindUniqueArgs} args - Arguments to find a WalletTransaction
     * @example
     * // Get one WalletTransaction
     * const walletTransaction = await prisma.walletTransaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WalletTransactionFindUniqueArgs>(args: SelectSubset<T, WalletTransactionFindUniqueArgs<ExtArgs>>): Prisma__WalletTransactionClient<$Result.GetResult<Prisma.$WalletTransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WalletTransaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WalletTransactionFindUniqueOrThrowArgs} args - Arguments to find a WalletTransaction
     * @example
     * // Get one WalletTransaction
     * const walletTransaction = await prisma.walletTransaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WalletTransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, WalletTransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WalletTransactionClient<$Result.GetResult<Prisma.$WalletTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WalletTransaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletTransactionFindFirstArgs} args - Arguments to find a WalletTransaction
     * @example
     * // Get one WalletTransaction
     * const walletTransaction = await prisma.walletTransaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WalletTransactionFindFirstArgs>(args?: SelectSubset<T, WalletTransactionFindFirstArgs<ExtArgs>>): Prisma__WalletTransactionClient<$Result.GetResult<Prisma.$WalletTransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WalletTransaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletTransactionFindFirstOrThrowArgs} args - Arguments to find a WalletTransaction
     * @example
     * // Get one WalletTransaction
     * const walletTransaction = await prisma.walletTransaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WalletTransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, WalletTransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__WalletTransactionClient<$Result.GetResult<Prisma.$WalletTransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WalletTransactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletTransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WalletTransactions
     * const walletTransactions = await prisma.walletTransaction.findMany()
     * 
     * // Get first 10 WalletTransactions
     * const walletTransactions = await prisma.walletTransaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const walletTransactionWithIdOnly = await prisma.walletTransaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WalletTransactionFindManyArgs>(args?: SelectSubset<T, WalletTransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WalletTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WalletTransaction.
     * @param {WalletTransactionCreateArgs} args - Arguments to create a WalletTransaction.
     * @example
     * // Create one WalletTransaction
     * const WalletTransaction = await prisma.walletTransaction.create({
     *   data: {
     *     // ... data to create a WalletTransaction
     *   }
     * })
     * 
     */
    create<T extends WalletTransactionCreateArgs>(args: SelectSubset<T, WalletTransactionCreateArgs<ExtArgs>>): Prisma__WalletTransactionClient<$Result.GetResult<Prisma.$WalletTransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WalletTransactions.
     * @param {WalletTransactionCreateManyArgs} args - Arguments to create many WalletTransactions.
     * @example
     * // Create many WalletTransactions
     * const walletTransaction = await prisma.walletTransaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WalletTransactionCreateManyArgs>(args?: SelectSubset<T, WalletTransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WalletTransactions and returns the data saved in the database.
     * @param {WalletTransactionCreateManyAndReturnArgs} args - Arguments to create many WalletTransactions.
     * @example
     * // Create many WalletTransactions
     * const walletTransaction = await prisma.walletTransaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WalletTransactions and only return the `id`
     * const walletTransactionWithIdOnly = await prisma.walletTransaction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WalletTransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, WalletTransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WalletTransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WalletTransaction.
     * @param {WalletTransactionDeleteArgs} args - Arguments to delete one WalletTransaction.
     * @example
     * // Delete one WalletTransaction
     * const WalletTransaction = await prisma.walletTransaction.delete({
     *   where: {
     *     // ... filter to delete one WalletTransaction
     *   }
     * })
     * 
     */
    delete<T extends WalletTransactionDeleteArgs>(args: SelectSubset<T, WalletTransactionDeleteArgs<ExtArgs>>): Prisma__WalletTransactionClient<$Result.GetResult<Prisma.$WalletTransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WalletTransaction.
     * @param {WalletTransactionUpdateArgs} args - Arguments to update one WalletTransaction.
     * @example
     * // Update one WalletTransaction
     * const walletTransaction = await prisma.walletTransaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WalletTransactionUpdateArgs>(args: SelectSubset<T, WalletTransactionUpdateArgs<ExtArgs>>): Prisma__WalletTransactionClient<$Result.GetResult<Prisma.$WalletTransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WalletTransactions.
     * @param {WalletTransactionDeleteManyArgs} args - Arguments to filter WalletTransactions to delete.
     * @example
     * // Delete a few WalletTransactions
     * const { count } = await prisma.walletTransaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WalletTransactionDeleteManyArgs>(args?: SelectSubset<T, WalletTransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WalletTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletTransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WalletTransactions
     * const walletTransaction = await prisma.walletTransaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WalletTransactionUpdateManyArgs>(args: SelectSubset<T, WalletTransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WalletTransactions and returns the data updated in the database.
     * @param {WalletTransactionUpdateManyAndReturnArgs} args - Arguments to update many WalletTransactions.
     * @example
     * // Update many WalletTransactions
     * const walletTransaction = await prisma.walletTransaction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WalletTransactions and only return the `id`
     * const walletTransactionWithIdOnly = await prisma.walletTransaction.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WalletTransactionUpdateManyAndReturnArgs>(args: SelectSubset<T, WalletTransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WalletTransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WalletTransaction.
     * @param {WalletTransactionUpsertArgs} args - Arguments to update or create a WalletTransaction.
     * @example
     * // Update or create a WalletTransaction
     * const walletTransaction = await prisma.walletTransaction.upsert({
     *   create: {
     *     // ... data to create a WalletTransaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WalletTransaction we want to update
     *   }
     * })
     */
    upsert<T extends WalletTransactionUpsertArgs>(args: SelectSubset<T, WalletTransactionUpsertArgs<ExtArgs>>): Prisma__WalletTransactionClient<$Result.GetResult<Prisma.$WalletTransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WalletTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletTransactionCountArgs} args - Arguments to filter WalletTransactions to count.
     * @example
     * // Count the number of WalletTransactions
     * const count = await prisma.walletTransaction.count({
     *   where: {
     *     // ... the filter for the WalletTransactions we want to count
     *   }
     * })
    **/
    count<T extends WalletTransactionCountArgs>(
      args?: Subset<T, WalletTransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WalletTransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WalletTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletTransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WalletTransactionAggregateArgs>(args: Subset<T, WalletTransactionAggregateArgs>): Prisma.PrismaPromise<GetWalletTransactionAggregateType<T>>

    /**
     * Group by WalletTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletTransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WalletTransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WalletTransactionGroupByArgs['orderBy'] }
        : { orderBy?: WalletTransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WalletTransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWalletTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WalletTransaction model
   */
  readonly fields: WalletTransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WalletTransaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WalletTransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WalletTransaction model
   */
  interface WalletTransactionFieldRefs {
    readonly id: FieldRef<"WalletTransaction", 'Int'>
    readonly userId: FieldRef<"WalletTransaction", 'Int'>
    readonly amount: FieldRef<"WalletTransaction", 'Float'>
    readonly type: FieldRef<"WalletTransaction", 'String'>
    readonly reference: FieldRef<"WalletTransaction", 'String'>
    readonly description: FieldRef<"WalletTransaction", 'String'>
    readonly createdAt: FieldRef<"WalletTransaction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WalletTransaction findUnique
   */
  export type WalletTransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTransaction
     */
    select?: WalletTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTransaction
     */
    omit?: WalletTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTransactionInclude<ExtArgs> | null
    /**
     * Filter, which WalletTransaction to fetch.
     */
    where: WalletTransactionWhereUniqueInput
  }

  /**
   * WalletTransaction findUniqueOrThrow
   */
  export type WalletTransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTransaction
     */
    select?: WalletTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTransaction
     */
    omit?: WalletTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTransactionInclude<ExtArgs> | null
    /**
     * Filter, which WalletTransaction to fetch.
     */
    where: WalletTransactionWhereUniqueInput
  }

  /**
   * WalletTransaction findFirst
   */
  export type WalletTransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTransaction
     */
    select?: WalletTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTransaction
     */
    omit?: WalletTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTransactionInclude<ExtArgs> | null
    /**
     * Filter, which WalletTransaction to fetch.
     */
    where?: WalletTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WalletTransactions to fetch.
     */
    orderBy?: WalletTransactionOrderByWithRelationInput | WalletTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WalletTransactions.
     */
    cursor?: WalletTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WalletTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WalletTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WalletTransactions.
     */
    distinct?: WalletTransactionScalarFieldEnum | WalletTransactionScalarFieldEnum[]
  }

  /**
   * WalletTransaction findFirstOrThrow
   */
  export type WalletTransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTransaction
     */
    select?: WalletTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTransaction
     */
    omit?: WalletTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTransactionInclude<ExtArgs> | null
    /**
     * Filter, which WalletTransaction to fetch.
     */
    where?: WalletTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WalletTransactions to fetch.
     */
    orderBy?: WalletTransactionOrderByWithRelationInput | WalletTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WalletTransactions.
     */
    cursor?: WalletTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WalletTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WalletTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WalletTransactions.
     */
    distinct?: WalletTransactionScalarFieldEnum | WalletTransactionScalarFieldEnum[]
  }

  /**
   * WalletTransaction findMany
   */
  export type WalletTransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTransaction
     */
    select?: WalletTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTransaction
     */
    omit?: WalletTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTransactionInclude<ExtArgs> | null
    /**
     * Filter, which WalletTransactions to fetch.
     */
    where?: WalletTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WalletTransactions to fetch.
     */
    orderBy?: WalletTransactionOrderByWithRelationInput | WalletTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WalletTransactions.
     */
    cursor?: WalletTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WalletTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WalletTransactions.
     */
    skip?: number
    distinct?: WalletTransactionScalarFieldEnum | WalletTransactionScalarFieldEnum[]
  }

  /**
   * WalletTransaction create
   */
  export type WalletTransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTransaction
     */
    select?: WalletTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTransaction
     */
    omit?: WalletTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a WalletTransaction.
     */
    data: XOR<WalletTransactionCreateInput, WalletTransactionUncheckedCreateInput>
  }

  /**
   * WalletTransaction createMany
   */
  export type WalletTransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WalletTransactions.
     */
    data: WalletTransactionCreateManyInput | WalletTransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WalletTransaction createManyAndReturn
   */
  export type WalletTransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTransaction
     */
    select?: WalletTransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTransaction
     */
    omit?: WalletTransactionOmit<ExtArgs> | null
    /**
     * The data used to create many WalletTransactions.
     */
    data: WalletTransactionCreateManyInput | WalletTransactionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTransactionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WalletTransaction update
   */
  export type WalletTransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTransaction
     */
    select?: WalletTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTransaction
     */
    omit?: WalletTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a WalletTransaction.
     */
    data: XOR<WalletTransactionUpdateInput, WalletTransactionUncheckedUpdateInput>
    /**
     * Choose, which WalletTransaction to update.
     */
    where: WalletTransactionWhereUniqueInput
  }

  /**
   * WalletTransaction updateMany
   */
  export type WalletTransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WalletTransactions.
     */
    data: XOR<WalletTransactionUpdateManyMutationInput, WalletTransactionUncheckedUpdateManyInput>
    /**
     * Filter which WalletTransactions to update
     */
    where?: WalletTransactionWhereInput
    /**
     * Limit how many WalletTransactions to update.
     */
    limit?: number
  }

  /**
   * WalletTransaction updateManyAndReturn
   */
  export type WalletTransactionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTransaction
     */
    select?: WalletTransactionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTransaction
     */
    omit?: WalletTransactionOmit<ExtArgs> | null
    /**
     * The data used to update WalletTransactions.
     */
    data: XOR<WalletTransactionUpdateManyMutationInput, WalletTransactionUncheckedUpdateManyInput>
    /**
     * Filter which WalletTransactions to update
     */
    where?: WalletTransactionWhereInput
    /**
     * Limit how many WalletTransactions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTransactionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * WalletTransaction upsert
   */
  export type WalletTransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTransaction
     */
    select?: WalletTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTransaction
     */
    omit?: WalletTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the WalletTransaction to update in case it exists.
     */
    where: WalletTransactionWhereUniqueInput
    /**
     * In case the WalletTransaction found by the `where` argument doesn't exist, create a new WalletTransaction with this data.
     */
    create: XOR<WalletTransactionCreateInput, WalletTransactionUncheckedCreateInput>
    /**
     * In case the WalletTransaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WalletTransactionUpdateInput, WalletTransactionUncheckedUpdateInput>
  }

  /**
   * WalletTransaction delete
   */
  export type WalletTransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTransaction
     */
    select?: WalletTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTransaction
     */
    omit?: WalletTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTransactionInclude<ExtArgs> | null
    /**
     * Filter which WalletTransaction to delete.
     */
    where: WalletTransactionWhereUniqueInput
  }

  /**
   * WalletTransaction deleteMany
   */
  export type WalletTransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WalletTransactions to delete
     */
    where?: WalletTransactionWhereInput
    /**
     * Limit how many WalletTransactions to delete.
     */
    limit?: number
  }

  /**
   * WalletTransaction without action
   */
  export type WalletTransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletTransaction
     */
    select?: WalletTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletTransaction
     */
    omit?: WalletTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletTransactionInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    password: 'password',
    phone: 'phone',
    walletBalance: 'walletBalance',
    role: 'role',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const SmmServiceScalarFieldEnum: {
    id: 'id',
    sizzleServiceId: 'sizzleServiceId',
    name: 'name',
    category: 'category',
    description: 'description',
    providerPrice: 'providerPrice',
    sellingPrice: 'sellingPrice',
    minQuantity: 'minQuantity',
    maxQuantity: 'maxQuantity',
    status: 'status',
    createdAt: 'createdAt'
  };

  export type SmmServiceScalarFieldEnum = (typeof SmmServiceScalarFieldEnum)[keyof typeof SmmServiceScalarFieldEnum]


  export const SmmOrderScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    serviceId: 'serviceId',
    providerOrderId: 'providerOrderId',
    link: 'link',
    quantity: 'quantity',
    amount: 'amount',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SmmOrderScalarFieldEnum = (typeof SmmOrderScalarFieldEnum)[keyof typeof SmmOrderScalarFieldEnum]


  export const DepositScalarFieldEnum: {
    userId: 'userId',
    amount: 'amount',
    transactionId: 'transactionId',
    receiptImage: 'receiptImage',
    status: 'status',
    createdAt: 'createdAt',
    id: 'id'
  };

  export type DepositScalarFieldEnum = (typeof DepositScalarFieldEnum)[keyof typeof DepositScalarFieldEnum]


  export const DigitalAccountScalarFieldEnum: {
    id: 'id',
    platform: 'platform',
    accountType: 'accountType',
    description: 'description',
    price: 'price',
    credentials: 'credentials',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    buyerId: 'buyerId',
    soldAt: 'soldAt'
  };

  export type DigitalAccountScalarFieldEnum = (typeof DigitalAccountScalarFieldEnum)[keyof typeof DigitalAccountScalarFieldEnum]


  export const WalletTransactionScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    amount: 'amount',
    type: 'type',
    reference: 'reference',
    description: 'description',
    createdAt: 'createdAt'
  };

  export type WalletTransactionScalarFieldEnum = (typeof WalletTransactionScalarFieldEnum)[keyof typeof WalletTransactionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    phone?: StringNullableFilter<"User"> | string | null
    walletBalance?: FloatFilter<"User"> | number
    role?: StringFilter<"User"> | string
    status?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    deposits?: DepositListRelationFilter
    purchasedAccounts?: DigitalAccountListRelationFilter
    orders?: SmmOrderListRelationFilter
    transactions?: WalletTransactionListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrderInput | SortOrder
    walletBalance?: SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deposits?: DepositOrderByRelationAggregateInput
    purchasedAccounts?: DigitalAccountOrderByRelationAggregateInput
    orders?: SmmOrderOrderByRelationAggregateInput
    transactions?: WalletTransactionOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    phone?: StringNullableFilter<"User"> | string | null
    walletBalance?: FloatFilter<"User"> | number
    role?: StringFilter<"User"> | string
    status?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    deposits?: DepositListRelationFilter
    purchasedAccounts?: DigitalAccountListRelationFilter
    orders?: SmmOrderListRelationFilter
    transactions?: WalletTransactionListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrderInput | SortOrder
    walletBalance?: SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    name?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    phone?: StringNullableWithAggregatesFilter<"User"> | string | null
    walletBalance?: FloatWithAggregatesFilter<"User"> | number
    role?: StringWithAggregatesFilter<"User"> | string
    status?: StringWithAggregatesFilter<"User"> | string
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type SmmServiceWhereInput = {
    AND?: SmmServiceWhereInput | SmmServiceWhereInput[]
    OR?: SmmServiceWhereInput[]
    NOT?: SmmServiceWhereInput | SmmServiceWhereInput[]
    id?: IntFilter<"SmmService"> | number
    sizzleServiceId?: StringFilter<"SmmService"> | string
    name?: StringFilter<"SmmService"> | string
    category?: StringFilter<"SmmService"> | string
    description?: StringNullableFilter<"SmmService"> | string | null
    providerPrice?: FloatFilter<"SmmService"> | number
    sellingPrice?: FloatFilter<"SmmService"> | number
    minQuantity?: IntFilter<"SmmService"> | number
    maxQuantity?: IntFilter<"SmmService"> | number
    status?: StringFilter<"SmmService"> | string
    createdAt?: DateTimeFilter<"SmmService"> | Date | string
    orders?: SmmOrderListRelationFilter
  }

  export type SmmServiceOrderByWithRelationInput = {
    id?: SortOrder
    sizzleServiceId?: SortOrder
    name?: SortOrder
    category?: SortOrder
    description?: SortOrderInput | SortOrder
    providerPrice?: SortOrder
    sellingPrice?: SortOrder
    minQuantity?: SortOrder
    maxQuantity?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    orders?: SmmOrderOrderByRelationAggregateInput
  }

  export type SmmServiceWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    sizzleServiceId?: string
    AND?: SmmServiceWhereInput | SmmServiceWhereInput[]
    OR?: SmmServiceWhereInput[]
    NOT?: SmmServiceWhereInput | SmmServiceWhereInput[]
    name?: StringFilter<"SmmService"> | string
    category?: StringFilter<"SmmService"> | string
    description?: StringNullableFilter<"SmmService"> | string | null
    providerPrice?: FloatFilter<"SmmService"> | number
    sellingPrice?: FloatFilter<"SmmService"> | number
    minQuantity?: IntFilter<"SmmService"> | number
    maxQuantity?: IntFilter<"SmmService"> | number
    status?: StringFilter<"SmmService"> | string
    createdAt?: DateTimeFilter<"SmmService"> | Date | string
    orders?: SmmOrderListRelationFilter
  }, "id" | "sizzleServiceId">

  export type SmmServiceOrderByWithAggregationInput = {
    id?: SortOrder
    sizzleServiceId?: SortOrder
    name?: SortOrder
    category?: SortOrder
    description?: SortOrderInput | SortOrder
    providerPrice?: SortOrder
    sellingPrice?: SortOrder
    minQuantity?: SortOrder
    maxQuantity?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    _count?: SmmServiceCountOrderByAggregateInput
    _avg?: SmmServiceAvgOrderByAggregateInput
    _max?: SmmServiceMaxOrderByAggregateInput
    _min?: SmmServiceMinOrderByAggregateInput
    _sum?: SmmServiceSumOrderByAggregateInput
  }

  export type SmmServiceScalarWhereWithAggregatesInput = {
    AND?: SmmServiceScalarWhereWithAggregatesInput | SmmServiceScalarWhereWithAggregatesInput[]
    OR?: SmmServiceScalarWhereWithAggregatesInput[]
    NOT?: SmmServiceScalarWhereWithAggregatesInput | SmmServiceScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"SmmService"> | number
    sizzleServiceId?: StringWithAggregatesFilter<"SmmService"> | string
    name?: StringWithAggregatesFilter<"SmmService"> | string
    category?: StringWithAggregatesFilter<"SmmService"> | string
    description?: StringNullableWithAggregatesFilter<"SmmService"> | string | null
    providerPrice?: FloatWithAggregatesFilter<"SmmService"> | number
    sellingPrice?: FloatWithAggregatesFilter<"SmmService"> | number
    minQuantity?: IntWithAggregatesFilter<"SmmService"> | number
    maxQuantity?: IntWithAggregatesFilter<"SmmService"> | number
    status?: StringWithAggregatesFilter<"SmmService"> | string
    createdAt?: DateTimeWithAggregatesFilter<"SmmService"> | Date | string
  }

  export type SmmOrderWhereInput = {
    AND?: SmmOrderWhereInput | SmmOrderWhereInput[]
    OR?: SmmOrderWhereInput[]
    NOT?: SmmOrderWhereInput | SmmOrderWhereInput[]
    id?: IntFilter<"SmmOrder"> | number
    userId?: IntFilter<"SmmOrder"> | number
    serviceId?: IntFilter<"SmmOrder"> | number
    providerOrderId?: StringNullableFilter<"SmmOrder"> | string | null
    link?: StringFilter<"SmmOrder"> | string
    quantity?: IntFilter<"SmmOrder"> | number
    amount?: FloatFilter<"SmmOrder"> | number
    status?: StringFilter<"SmmOrder"> | string
    createdAt?: DateTimeFilter<"SmmOrder"> | Date | string
    updatedAt?: DateTimeFilter<"SmmOrder"> | Date | string
    service?: XOR<SmmServiceScalarRelationFilter, SmmServiceWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type SmmOrderOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    serviceId?: SortOrder
    providerOrderId?: SortOrderInput | SortOrder
    link?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    service?: SmmServiceOrderByWithRelationInput
    user?: UserOrderByWithRelationInput
  }

  export type SmmOrderWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: SmmOrderWhereInput | SmmOrderWhereInput[]
    OR?: SmmOrderWhereInput[]
    NOT?: SmmOrderWhereInput | SmmOrderWhereInput[]
    userId?: IntFilter<"SmmOrder"> | number
    serviceId?: IntFilter<"SmmOrder"> | number
    providerOrderId?: StringNullableFilter<"SmmOrder"> | string | null
    link?: StringFilter<"SmmOrder"> | string
    quantity?: IntFilter<"SmmOrder"> | number
    amount?: FloatFilter<"SmmOrder"> | number
    status?: StringFilter<"SmmOrder"> | string
    createdAt?: DateTimeFilter<"SmmOrder"> | Date | string
    updatedAt?: DateTimeFilter<"SmmOrder"> | Date | string
    service?: XOR<SmmServiceScalarRelationFilter, SmmServiceWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type SmmOrderOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    serviceId?: SortOrder
    providerOrderId?: SortOrderInput | SortOrder
    link?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SmmOrderCountOrderByAggregateInput
    _avg?: SmmOrderAvgOrderByAggregateInput
    _max?: SmmOrderMaxOrderByAggregateInput
    _min?: SmmOrderMinOrderByAggregateInput
    _sum?: SmmOrderSumOrderByAggregateInput
  }

  export type SmmOrderScalarWhereWithAggregatesInput = {
    AND?: SmmOrderScalarWhereWithAggregatesInput | SmmOrderScalarWhereWithAggregatesInput[]
    OR?: SmmOrderScalarWhereWithAggregatesInput[]
    NOT?: SmmOrderScalarWhereWithAggregatesInput | SmmOrderScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"SmmOrder"> | number
    userId?: IntWithAggregatesFilter<"SmmOrder"> | number
    serviceId?: IntWithAggregatesFilter<"SmmOrder"> | number
    providerOrderId?: StringNullableWithAggregatesFilter<"SmmOrder"> | string | null
    link?: StringWithAggregatesFilter<"SmmOrder"> | string
    quantity?: IntWithAggregatesFilter<"SmmOrder"> | number
    amount?: FloatWithAggregatesFilter<"SmmOrder"> | number
    status?: StringWithAggregatesFilter<"SmmOrder"> | string
    createdAt?: DateTimeWithAggregatesFilter<"SmmOrder"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"SmmOrder"> | Date | string
  }

  export type DepositWhereInput = {
    AND?: DepositWhereInput | DepositWhereInput[]
    OR?: DepositWhereInput[]
    NOT?: DepositWhereInput | DepositWhereInput[]
    userId?: IntFilter<"Deposit"> | number
    amount?: FloatFilter<"Deposit"> | number
    transactionId?: StringFilter<"Deposit"> | string
    receiptImage?: StringNullableFilter<"Deposit"> | string | null
    status?: StringFilter<"Deposit"> | string
    createdAt?: DateTimeFilter<"Deposit"> | Date | string
    id?: StringFilter<"Deposit"> | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type DepositOrderByWithRelationInput = {
    userId?: SortOrder
    amount?: SortOrder
    transactionId?: SortOrder
    receiptImage?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    id?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type DepositWhereUniqueInput = Prisma.AtLeast<{
    transactionId?: string
    id?: string
    AND?: DepositWhereInput | DepositWhereInput[]
    OR?: DepositWhereInput[]
    NOT?: DepositWhereInput | DepositWhereInput[]
    userId?: IntFilter<"Deposit"> | number
    amount?: FloatFilter<"Deposit"> | number
    receiptImage?: StringNullableFilter<"Deposit"> | string | null
    status?: StringFilter<"Deposit"> | string
    createdAt?: DateTimeFilter<"Deposit"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "transactionId">

  export type DepositOrderByWithAggregationInput = {
    userId?: SortOrder
    amount?: SortOrder
    transactionId?: SortOrder
    receiptImage?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    id?: SortOrder
    _count?: DepositCountOrderByAggregateInput
    _avg?: DepositAvgOrderByAggregateInput
    _max?: DepositMaxOrderByAggregateInput
    _min?: DepositMinOrderByAggregateInput
    _sum?: DepositSumOrderByAggregateInput
  }

  export type DepositScalarWhereWithAggregatesInput = {
    AND?: DepositScalarWhereWithAggregatesInput | DepositScalarWhereWithAggregatesInput[]
    OR?: DepositScalarWhereWithAggregatesInput[]
    NOT?: DepositScalarWhereWithAggregatesInput | DepositScalarWhereWithAggregatesInput[]
    userId?: IntWithAggregatesFilter<"Deposit"> | number
    amount?: FloatWithAggregatesFilter<"Deposit"> | number
    transactionId?: StringWithAggregatesFilter<"Deposit"> | string
    receiptImage?: StringNullableWithAggregatesFilter<"Deposit"> | string | null
    status?: StringWithAggregatesFilter<"Deposit"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Deposit"> | Date | string
    id?: StringWithAggregatesFilter<"Deposit"> | string
  }

  export type DigitalAccountWhereInput = {
    AND?: DigitalAccountWhereInput | DigitalAccountWhereInput[]
    OR?: DigitalAccountWhereInput[]
    NOT?: DigitalAccountWhereInput | DigitalAccountWhereInput[]
    id?: IntFilter<"DigitalAccount"> | number
    platform?: StringFilter<"DigitalAccount"> | string
    accountType?: StringFilter<"DigitalAccount"> | string
    description?: StringNullableFilter<"DigitalAccount"> | string | null
    price?: FloatFilter<"DigitalAccount"> | number
    credentials?: StringFilter<"DigitalAccount"> | string
    status?: StringFilter<"DigitalAccount"> | string
    createdAt?: DateTimeFilter<"DigitalAccount"> | Date | string
    updatedAt?: DateTimeFilter<"DigitalAccount"> | Date | string
    buyerId?: IntNullableFilter<"DigitalAccount"> | number | null
    soldAt?: DateTimeNullableFilter<"DigitalAccount"> | Date | string | null
    buyer?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }

  export type DigitalAccountOrderByWithRelationInput = {
    id?: SortOrder
    platform?: SortOrder
    accountType?: SortOrder
    description?: SortOrderInput | SortOrder
    price?: SortOrder
    credentials?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    buyerId?: SortOrderInput | SortOrder
    soldAt?: SortOrderInput | SortOrder
    buyer?: UserOrderByWithRelationInput
  }

  export type DigitalAccountWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: DigitalAccountWhereInput | DigitalAccountWhereInput[]
    OR?: DigitalAccountWhereInput[]
    NOT?: DigitalAccountWhereInput | DigitalAccountWhereInput[]
    platform?: StringFilter<"DigitalAccount"> | string
    accountType?: StringFilter<"DigitalAccount"> | string
    description?: StringNullableFilter<"DigitalAccount"> | string | null
    price?: FloatFilter<"DigitalAccount"> | number
    credentials?: StringFilter<"DigitalAccount"> | string
    status?: StringFilter<"DigitalAccount"> | string
    createdAt?: DateTimeFilter<"DigitalAccount"> | Date | string
    updatedAt?: DateTimeFilter<"DigitalAccount"> | Date | string
    buyerId?: IntNullableFilter<"DigitalAccount"> | number | null
    soldAt?: DateTimeNullableFilter<"DigitalAccount"> | Date | string | null
    buyer?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }, "id">

  export type DigitalAccountOrderByWithAggregationInput = {
    id?: SortOrder
    platform?: SortOrder
    accountType?: SortOrder
    description?: SortOrderInput | SortOrder
    price?: SortOrder
    credentials?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    buyerId?: SortOrderInput | SortOrder
    soldAt?: SortOrderInput | SortOrder
    _count?: DigitalAccountCountOrderByAggregateInput
    _avg?: DigitalAccountAvgOrderByAggregateInput
    _max?: DigitalAccountMaxOrderByAggregateInput
    _min?: DigitalAccountMinOrderByAggregateInput
    _sum?: DigitalAccountSumOrderByAggregateInput
  }

  export type DigitalAccountScalarWhereWithAggregatesInput = {
    AND?: DigitalAccountScalarWhereWithAggregatesInput | DigitalAccountScalarWhereWithAggregatesInput[]
    OR?: DigitalAccountScalarWhereWithAggregatesInput[]
    NOT?: DigitalAccountScalarWhereWithAggregatesInput | DigitalAccountScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"DigitalAccount"> | number
    platform?: StringWithAggregatesFilter<"DigitalAccount"> | string
    accountType?: StringWithAggregatesFilter<"DigitalAccount"> | string
    description?: StringNullableWithAggregatesFilter<"DigitalAccount"> | string | null
    price?: FloatWithAggregatesFilter<"DigitalAccount"> | number
    credentials?: StringWithAggregatesFilter<"DigitalAccount"> | string
    status?: StringWithAggregatesFilter<"DigitalAccount"> | string
    createdAt?: DateTimeWithAggregatesFilter<"DigitalAccount"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"DigitalAccount"> | Date | string
    buyerId?: IntNullableWithAggregatesFilter<"DigitalAccount"> | number | null
    soldAt?: DateTimeNullableWithAggregatesFilter<"DigitalAccount"> | Date | string | null
  }

  export type WalletTransactionWhereInput = {
    AND?: WalletTransactionWhereInput | WalletTransactionWhereInput[]
    OR?: WalletTransactionWhereInput[]
    NOT?: WalletTransactionWhereInput | WalletTransactionWhereInput[]
    id?: IntFilter<"WalletTransaction"> | number
    userId?: IntFilter<"WalletTransaction"> | number
    amount?: FloatFilter<"WalletTransaction"> | number
    type?: StringFilter<"WalletTransaction"> | string
    reference?: StringNullableFilter<"WalletTransaction"> | string | null
    description?: StringFilter<"WalletTransaction"> | string
    createdAt?: DateTimeFilter<"WalletTransaction"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type WalletTransactionOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    reference?: SortOrderInput | SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type WalletTransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: WalletTransactionWhereInput | WalletTransactionWhereInput[]
    OR?: WalletTransactionWhereInput[]
    NOT?: WalletTransactionWhereInput | WalletTransactionWhereInput[]
    userId?: IntFilter<"WalletTransaction"> | number
    amount?: FloatFilter<"WalletTransaction"> | number
    type?: StringFilter<"WalletTransaction"> | string
    reference?: StringNullableFilter<"WalletTransaction"> | string | null
    description?: StringFilter<"WalletTransaction"> | string
    createdAt?: DateTimeFilter<"WalletTransaction"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type WalletTransactionOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    reference?: SortOrderInput | SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    _count?: WalletTransactionCountOrderByAggregateInput
    _avg?: WalletTransactionAvgOrderByAggregateInput
    _max?: WalletTransactionMaxOrderByAggregateInput
    _min?: WalletTransactionMinOrderByAggregateInput
    _sum?: WalletTransactionSumOrderByAggregateInput
  }

  export type WalletTransactionScalarWhereWithAggregatesInput = {
    AND?: WalletTransactionScalarWhereWithAggregatesInput | WalletTransactionScalarWhereWithAggregatesInput[]
    OR?: WalletTransactionScalarWhereWithAggregatesInput[]
    NOT?: WalletTransactionScalarWhereWithAggregatesInput | WalletTransactionScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"WalletTransaction"> | number
    userId?: IntWithAggregatesFilter<"WalletTransaction"> | number
    amount?: FloatWithAggregatesFilter<"WalletTransaction"> | number
    type?: StringWithAggregatesFilter<"WalletTransaction"> | string
    reference?: StringNullableWithAggregatesFilter<"WalletTransaction"> | string | null
    description?: StringWithAggregatesFilter<"WalletTransaction"> | string
    createdAt?: DateTimeWithAggregatesFilter<"WalletTransaction"> | Date | string
  }

  export type UserCreateInput = {
    name: string
    email: string
    password: string
    phone?: string | null
    walletBalance?: number
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deposits?: DepositCreateNestedManyWithoutUserInput
    purchasedAccounts?: DigitalAccountCreateNestedManyWithoutBuyerInput
    orders?: SmmOrderCreateNestedManyWithoutUserInput
    transactions?: WalletTransactionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    name: string
    email: string
    password: string
    phone?: string | null
    walletBalance?: number
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deposits?: DepositUncheckedCreateNestedManyWithoutUserInput
    purchasedAccounts?: DigitalAccountUncheckedCreateNestedManyWithoutBuyerInput
    orders?: SmmOrderUncheckedCreateNestedManyWithoutUserInput
    transactions?: WalletTransactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    walletBalance?: FloatFieldUpdateOperationsInput | number
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deposits?: DepositUpdateManyWithoutUserNestedInput
    purchasedAccounts?: DigitalAccountUpdateManyWithoutBuyerNestedInput
    orders?: SmmOrderUpdateManyWithoutUserNestedInput
    transactions?: WalletTransactionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    walletBalance?: FloatFieldUpdateOperationsInput | number
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deposits?: DepositUncheckedUpdateManyWithoutUserNestedInput
    purchasedAccounts?: DigitalAccountUncheckedUpdateManyWithoutBuyerNestedInput
    orders?: SmmOrderUncheckedUpdateManyWithoutUserNestedInput
    transactions?: WalletTransactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: number
    name: string
    email: string
    password: string
    phone?: string | null
    walletBalance?: number
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    walletBalance?: FloatFieldUpdateOperationsInput | number
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    walletBalance?: FloatFieldUpdateOperationsInput | number
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SmmServiceCreateInput = {
    sizzleServiceId: string
    name: string
    category: string
    description?: string | null
    providerPrice: number
    sellingPrice: number
    minQuantity: number
    maxQuantity: number
    status?: string
    createdAt?: Date | string
    orders?: SmmOrderCreateNestedManyWithoutServiceInput
  }

  export type SmmServiceUncheckedCreateInput = {
    id?: number
    sizzleServiceId: string
    name: string
    category: string
    description?: string | null
    providerPrice: number
    sellingPrice: number
    minQuantity: number
    maxQuantity: number
    status?: string
    createdAt?: Date | string
    orders?: SmmOrderUncheckedCreateNestedManyWithoutServiceInput
  }

  export type SmmServiceUpdateInput = {
    sizzleServiceId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    providerPrice?: FloatFieldUpdateOperationsInput | number
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    minQuantity?: IntFieldUpdateOperationsInput | number
    maxQuantity?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: SmmOrderUpdateManyWithoutServiceNestedInput
  }

  export type SmmServiceUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    sizzleServiceId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    providerPrice?: FloatFieldUpdateOperationsInput | number
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    minQuantity?: IntFieldUpdateOperationsInput | number
    maxQuantity?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: SmmOrderUncheckedUpdateManyWithoutServiceNestedInput
  }

  export type SmmServiceCreateManyInput = {
    id?: number
    sizzleServiceId: string
    name: string
    category: string
    description?: string | null
    providerPrice: number
    sellingPrice: number
    minQuantity: number
    maxQuantity: number
    status?: string
    createdAt?: Date | string
  }

  export type SmmServiceUpdateManyMutationInput = {
    sizzleServiceId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    providerPrice?: FloatFieldUpdateOperationsInput | number
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    minQuantity?: IntFieldUpdateOperationsInput | number
    maxQuantity?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SmmServiceUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    sizzleServiceId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    providerPrice?: FloatFieldUpdateOperationsInput | number
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    minQuantity?: IntFieldUpdateOperationsInput | number
    maxQuantity?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SmmOrderCreateInput = {
    providerOrderId?: string | null
    link: string
    quantity: number
    amount: number
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    service: SmmServiceCreateNestedOneWithoutOrdersInput
    user: UserCreateNestedOneWithoutOrdersInput
  }

  export type SmmOrderUncheckedCreateInput = {
    id?: number
    userId: number
    serviceId: number
    providerOrderId?: string | null
    link: string
    quantity: number
    amount: number
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SmmOrderUpdateInput = {
    providerOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    link?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    service?: SmmServiceUpdateOneRequiredWithoutOrdersNestedInput
    user?: UserUpdateOneRequiredWithoutOrdersNestedInput
  }

  export type SmmOrderUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    serviceId?: IntFieldUpdateOperationsInput | number
    providerOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    link?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SmmOrderCreateManyInput = {
    id?: number
    userId: number
    serviceId: number
    providerOrderId?: string | null
    link: string
    quantity: number
    amount: number
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SmmOrderUpdateManyMutationInput = {
    providerOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    link?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SmmOrderUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    serviceId?: IntFieldUpdateOperationsInput | number
    providerOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    link?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepositCreateInput = {
    amount: number
    transactionId: string
    receiptImage?: string | null
    status?: string
    createdAt?: Date | string
    id?: string
    user: UserCreateNestedOneWithoutDepositsInput
  }

  export type DepositUncheckedCreateInput = {
    userId: number
    amount: number
    transactionId: string
    receiptImage?: string | null
    status?: string
    createdAt?: Date | string
    id?: string
  }

  export type DepositUpdateInput = {
    amount?: FloatFieldUpdateOperationsInput | number
    transactionId?: StringFieldUpdateOperationsInput | string
    receiptImage?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    id?: StringFieldUpdateOperationsInput | string
    user?: UserUpdateOneRequiredWithoutDepositsNestedInput
  }

  export type DepositUncheckedUpdateInput = {
    userId?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    transactionId?: StringFieldUpdateOperationsInput | string
    receiptImage?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    id?: StringFieldUpdateOperationsInput | string
  }

  export type DepositCreateManyInput = {
    userId: number
    amount: number
    transactionId: string
    receiptImage?: string | null
    status?: string
    createdAt?: Date | string
    id?: string
  }

  export type DepositUpdateManyMutationInput = {
    amount?: FloatFieldUpdateOperationsInput | number
    transactionId?: StringFieldUpdateOperationsInput | string
    receiptImage?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    id?: StringFieldUpdateOperationsInput | string
  }

  export type DepositUncheckedUpdateManyInput = {
    userId?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    transactionId?: StringFieldUpdateOperationsInput | string
    receiptImage?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    id?: StringFieldUpdateOperationsInput | string
  }

  export type DigitalAccountCreateInput = {
    platform: string
    accountType: string
    description?: string | null
    price: number
    credentials: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    soldAt?: Date | string | null
    buyer?: UserCreateNestedOneWithoutPurchasedAccountsInput
  }

  export type DigitalAccountUncheckedCreateInput = {
    id?: number
    platform: string
    accountType: string
    description?: string | null
    price: number
    credentials: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    buyerId?: number | null
    soldAt?: Date | string | null
  }

  export type DigitalAccountUpdateInput = {
    platform?: StringFieldUpdateOperationsInput | string
    accountType?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    credentials?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    soldAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buyer?: UserUpdateOneWithoutPurchasedAccountsNestedInput
  }

  export type DigitalAccountUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    platform?: StringFieldUpdateOperationsInput | string
    accountType?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    credentials?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    buyerId?: NullableIntFieldUpdateOperationsInput | number | null
    soldAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DigitalAccountCreateManyInput = {
    id?: number
    platform: string
    accountType: string
    description?: string | null
    price: number
    credentials: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    buyerId?: number | null
    soldAt?: Date | string | null
  }

  export type DigitalAccountUpdateManyMutationInput = {
    platform?: StringFieldUpdateOperationsInput | string
    accountType?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    credentials?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    soldAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DigitalAccountUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    platform?: StringFieldUpdateOperationsInput | string
    accountType?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    credentials?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    buyerId?: NullableIntFieldUpdateOperationsInput | number | null
    soldAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WalletTransactionCreateInput = {
    amount: number
    type: string
    reference?: string | null
    description: string
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutTransactionsInput
  }

  export type WalletTransactionUncheckedCreateInput = {
    id?: number
    userId: number
    amount: number
    type: string
    reference?: string | null
    description: string
    createdAt?: Date | string
  }

  export type WalletTransactionUpdateInput = {
    amount?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutTransactionsNestedInput
  }

  export type WalletTransactionUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletTransactionCreateManyInput = {
    id?: number
    userId: number
    amount: number
    type: string
    reference?: string | null
    description: string
    createdAt?: Date | string
  }

  export type WalletTransactionUpdateManyMutationInput = {
    amount?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletTransactionUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type DepositListRelationFilter = {
    every?: DepositWhereInput
    some?: DepositWhereInput
    none?: DepositWhereInput
  }

  export type DigitalAccountListRelationFilter = {
    every?: DigitalAccountWhereInput
    some?: DigitalAccountWhereInput
    none?: DigitalAccountWhereInput
  }

  export type SmmOrderListRelationFilter = {
    every?: SmmOrderWhereInput
    some?: SmmOrderWhereInput
    none?: SmmOrderWhereInput
  }

  export type WalletTransactionListRelationFilter = {
    every?: WalletTransactionWhereInput
    some?: WalletTransactionWhereInput
    none?: WalletTransactionWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type DepositOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DigitalAccountOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SmmOrderOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WalletTransactionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrder
    walletBalance?: SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
    walletBalance?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrder
    walletBalance?: SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrder
    walletBalance?: SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
    walletBalance?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type SmmServiceCountOrderByAggregateInput = {
    id?: SortOrder
    sizzleServiceId?: SortOrder
    name?: SortOrder
    category?: SortOrder
    description?: SortOrder
    providerPrice?: SortOrder
    sellingPrice?: SortOrder
    minQuantity?: SortOrder
    maxQuantity?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type SmmServiceAvgOrderByAggregateInput = {
    id?: SortOrder
    providerPrice?: SortOrder
    sellingPrice?: SortOrder
    minQuantity?: SortOrder
    maxQuantity?: SortOrder
  }

  export type SmmServiceMaxOrderByAggregateInput = {
    id?: SortOrder
    sizzleServiceId?: SortOrder
    name?: SortOrder
    category?: SortOrder
    description?: SortOrder
    providerPrice?: SortOrder
    sellingPrice?: SortOrder
    minQuantity?: SortOrder
    maxQuantity?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type SmmServiceMinOrderByAggregateInput = {
    id?: SortOrder
    sizzleServiceId?: SortOrder
    name?: SortOrder
    category?: SortOrder
    description?: SortOrder
    providerPrice?: SortOrder
    sellingPrice?: SortOrder
    minQuantity?: SortOrder
    maxQuantity?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type SmmServiceSumOrderByAggregateInput = {
    id?: SortOrder
    providerPrice?: SortOrder
    sellingPrice?: SortOrder
    minQuantity?: SortOrder
    maxQuantity?: SortOrder
  }

  export type SmmServiceScalarRelationFilter = {
    is?: SmmServiceWhereInput
    isNot?: SmmServiceWhereInput
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type SmmOrderCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    serviceId?: SortOrder
    providerOrderId?: SortOrder
    link?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SmmOrderAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    serviceId?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
  }

  export type SmmOrderMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    serviceId?: SortOrder
    providerOrderId?: SortOrder
    link?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SmmOrderMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    serviceId?: SortOrder
    providerOrderId?: SortOrder
    link?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SmmOrderSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    serviceId?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
  }

  export type DepositCountOrderByAggregateInput = {
    userId?: SortOrder
    amount?: SortOrder
    transactionId?: SortOrder
    receiptImage?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    id?: SortOrder
  }

  export type DepositAvgOrderByAggregateInput = {
    userId?: SortOrder
    amount?: SortOrder
  }

  export type DepositMaxOrderByAggregateInput = {
    userId?: SortOrder
    amount?: SortOrder
    transactionId?: SortOrder
    receiptImage?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    id?: SortOrder
  }

  export type DepositMinOrderByAggregateInput = {
    userId?: SortOrder
    amount?: SortOrder
    transactionId?: SortOrder
    receiptImage?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    id?: SortOrder
  }

  export type DepositSumOrderByAggregateInput = {
    userId?: SortOrder
    amount?: SortOrder
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type DigitalAccountCountOrderByAggregateInput = {
    id?: SortOrder
    platform?: SortOrder
    accountType?: SortOrder
    description?: SortOrder
    price?: SortOrder
    credentials?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    buyerId?: SortOrder
    soldAt?: SortOrder
  }

  export type DigitalAccountAvgOrderByAggregateInput = {
    id?: SortOrder
    price?: SortOrder
    buyerId?: SortOrder
  }

  export type DigitalAccountMaxOrderByAggregateInput = {
    id?: SortOrder
    platform?: SortOrder
    accountType?: SortOrder
    description?: SortOrder
    price?: SortOrder
    credentials?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    buyerId?: SortOrder
    soldAt?: SortOrder
  }

  export type DigitalAccountMinOrderByAggregateInput = {
    id?: SortOrder
    platform?: SortOrder
    accountType?: SortOrder
    description?: SortOrder
    price?: SortOrder
    credentials?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    buyerId?: SortOrder
    soldAt?: SortOrder
  }

  export type DigitalAccountSumOrderByAggregateInput = {
    id?: SortOrder
    price?: SortOrder
    buyerId?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type WalletTransactionCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    reference?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type WalletTransactionAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
  }

  export type WalletTransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    reference?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type WalletTransactionMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    reference?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type WalletTransactionSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
  }

  export type DepositCreateNestedManyWithoutUserInput = {
    create?: XOR<DepositCreateWithoutUserInput, DepositUncheckedCreateWithoutUserInput> | DepositCreateWithoutUserInput[] | DepositUncheckedCreateWithoutUserInput[]
    connectOrCreate?: DepositCreateOrConnectWithoutUserInput | DepositCreateOrConnectWithoutUserInput[]
    createMany?: DepositCreateManyUserInputEnvelope
    connect?: DepositWhereUniqueInput | DepositWhereUniqueInput[]
  }

  export type DigitalAccountCreateNestedManyWithoutBuyerInput = {
    create?: XOR<DigitalAccountCreateWithoutBuyerInput, DigitalAccountUncheckedCreateWithoutBuyerInput> | DigitalAccountCreateWithoutBuyerInput[] | DigitalAccountUncheckedCreateWithoutBuyerInput[]
    connectOrCreate?: DigitalAccountCreateOrConnectWithoutBuyerInput | DigitalAccountCreateOrConnectWithoutBuyerInput[]
    createMany?: DigitalAccountCreateManyBuyerInputEnvelope
    connect?: DigitalAccountWhereUniqueInput | DigitalAccountWhereUniqueInput[]
  }

  export type SmmOrderCreateNestedManyWithoutUserInput = {
    create?: XOR<SmmOrderCreateWithoutUserInput, SmmOrderUncheckedCreateWithoutUserInput> | SmmOrderCreateWithoutUserInput[] | SmmOrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SmmOrderCreateOrConnectWithoutUserInput | SmmOrderCreateOrConnectWithoutUserInput[]
    createMany?: SmmOrderCreateManyUserInputEnvelope
    connect?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
  }

  export type WalletTransactionCreateNestedManyWithoutUserInput = {
    create?: XOR<WalletTransactionCreateWithoutUserInput, WalletTransactionUncheckedCreateWithoutUserInput> | WalletTransactionCreateWithoutUserInput[] | WalletTransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WalletTransactionCreateOrConnectWithoutUserInput | WalletTransactionCreateOrConnectWithoutUserInput[]
    createMany?: WalletTransactionCreateManyUserInputEnvelope
    connect?: WalletTransactionWhereUniqueInput | WalletTransactionWhereUniqueInput[]
  }

  export type DepositUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<DepositCreateWithoutUserInput, DepositUncheckedCreateWithoutUserInput> | DepositCreateWithoutUserInput[] | DepositUncheckedCreateWithoutUserInput[]
    connectOrCreate?: DepositCreateOrConnectWithoutUserInput | DepositCreateOrConnectWithoutUserInput[]
    createMany?: DepositCreateManyUserInputEnvelope
    connect?: DepositWhereUniqueInput | DepositWhereUniqueInput[]
  }

  export type DigitalAccountUncheckedCreateNestedManyWithoutBuyerInput = {
    create?: XOR<DigitalAccountCreateWithoutBuyerInput, DigitalAccountUncheckedCreateWithoutBuyerInput> | DigitalAccountCreateWithoutBuyerInput[] | DigitalAccountUncheckedCreateWithoutBuyerInput[]
    connectOrCreate?: DigitalAccountCreateOrConnectWithoutBuyerInput | DigitalAccountCreateOrConnectWithoutBuyerInput[]
    createMany?: DigitalAccountCreateManyBuyerInputEnvelope
    connect?: DigitalAccountWhereUniqueInput | DigitalAccountWhereUniqueInput[]
  }

  export type SmmOrderUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SmmOrderCreateWithoutUserInput, SmmOrderUncheckedCreateWithoutUserInput> | SmmOrderCreateWithoutUserInput[] | SmmOrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SmmOrderCreateOrConnectWithoutUserInput | SmmOrderCreateOrConnectWithoutUserInput[]
    createMany?: SmmOrderCreateManyUserInputEnvelope
    connect?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
  }

  export type WalletTransactionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<WalletTransactionCreateWithoutUserInput, WalletTransactionUncheckedCreateWithoutUserInput> | WalletTransactionCreateWithoutUserInput[] | WalletTransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WalletTransactionCreateOrConnectWithoutUserInput | WalletTransactionCreateOrConnectWithoutUserInput[]
    createMany?: WalletTransactionCreateManyUserInputEnvelope
    connect?: WalletTransactionWhereUniqueInput | WalletTransactionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type DepositUpdateManyWithoutUserNestedInput = {
    create?: XOR<DepositCreateWithoutUserInput, DepositUncheckedCreateWithoutUserInput> | DepositCreateWithoutUserInput[] | DepositUncheckedCreateWithoutUserInput[]
    connectOrCreate?: DepositCreateOrConnectWithoutUserInput | DepositCreateOrConnectWithoutUserInput[]
    upsert?: DepositUpsertWithWhereUniqueWithoutUserInput | DepositUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: DepositCreateManyUserInputEnvelope
    set?: DepositWhereUniqueInput | DepositWhereUniqueInput[]
    disconnect?: DepositWhereUniqueInput | DepositWhereUniqueInput[]
    delete?: DepositWhereUniqueInput | DepositWhereUniqueInput[]
    connect?: DepositWhereUniqueInput | DepositWhereUniqueInput[]
    update?: DepositUpdateWithWhereUniqueWithoutUserInput | DepositUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: DepositUpdateManyWithWhereWithoutUserInput | DepositUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: DepositScalarWhereInput | DepositScalarWhereInput[]
  }

  export type DigitalAccountUpdateManyWithoutBuyerNestedInput = {
    create?: XOR<DigitalAccountCreateWithoutBuyerInput, DigitalAccountUncheckedCreateWithoutBuyerInput> | DigitalAccountCreateWithoutBuyerInput[] | DigitalAccountUncheckedCreateWithoutBuyerInput[]
    connectOrCreate?: DigitalAccountCreateOrConnectWithoutBuyerInput | DigitalAccountCreateOrConnectWithoutBuyerInput[]
    upsert?: DigitalAccountUpsertWithWhereUniqueWithoutBuyerInput | DigitalAccountUpsertWithWhereUniqueWithoutBuyerInput[]
    createMany?: DigitalAccountCreateManyBuyerInputEnvelope
    set?: DigitalAccountWhereUniqueInput | DigitalAccountWhereUniqueInput[]
    disconnect?: DigitalAccountWhereUniqueInput | DigitalAccountWhereUniqueInput[]
    delete?: DigitalAccountWhereUniqueInput | DigitalAccountWhereUniqueInput[]
    connect?: DigitalAccountWhereUniqueInput | DigitalAccountWhereUniqueInput[]
    update?: DigitalAccountUpdateWithWhereUniqueWithoutBuyerInput | DigitalAccountUpdateWithWhereUniqueWithoutBuyerInput[]
    updateMany?: DigitalAccountUpdateManyWithWhereWithoutBuyerInput | DigitalAccountUpdateManyWithWhereWithoutBuyerInput[]
    deleteMany?: DigitalAccountScalarWhereInput | DigitalAccountScalarWhereInput[]
  }

  export type SmmOrderUpdateManyWithoutUserNestedInput = {
    create?: XOR<SmmOrderCreateWithoutUserInput, SmmOrderUncheckedCreateWithoutUserInput> | SmmOrderCreateWithoutUserInput[] | SmmOrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SmmOrderCreateOrConnectWithoutUserInput | SmmOrderCreateOrConnectWithoutUserInput[]
    upsert?: SmmOrderUpsertWithWhereUniqueWithoutUserInput | SmmOrderUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SmmOrderCreateManyUserInputEnvelope
    set?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    disconnect?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    delete?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    connect?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    update?: SmmOrderUpdateWithWhereUniqueWithoutUserInput | SmmOrderUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SmmOrderUpdateManyWithWhereWithoutUserInput | SmmOrderUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SmmOrderScalarWhereInput | SmmOrderScalarWhereInput[]
  }

  export type WalletTransactionUpdateManyWithoutUserNestedInput = {
    create?: XOR<WalletTransactionCreateWithoutUserInput, WalletTransactionUncheckedCreateWithoutUserInput> | WalletTransactionCreateWithoutUserInput[] | WalletTransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WalletTransactionCreateOrConnectWithoutUserInput | WalletTransactionCreateOrConnectWithoutUserInput[]
    upsert?: WalletTransactionUpsertWithWhereUniqueWithoutUserInput | WalletTransactionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: WalletTransactionCreateManyUserInputEnvelope
    set?: WalletTransactionWhereUniqueInput | WalletTransactionWhereUniqueInput[]
    disconnect?: WalletTransactionWhereUniqueInput | WalletTransactionWhereUniqueInput[]
    delete?: WalletTransactionWhereUniqueInput | WalletTransactionWhereUniqueInput[]
    connect?: WalletTransactionWhereUniqueInput | WalletTransactionWhereUniqueInput[]
    update?: WalletTransactionUpdateWithWhereUniqueWithoutUserInput | WalletTransactionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: WalletTransactionUpdateManyWithWhereWithoutUserInput | WalletTransactionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: WalletTransactionScalarWhereInput | WalletTransactionScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DepositUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<DepositCreateWithoutUserInput, DepositUncheckedCreateWithoutUserInput> | DepositCreateWithoutUserInput[] | DepositUncheckedCreateWithoutUserInput[]
    connectOrCreate?: DepositCreateOrConnectWithoutUserInput | DepositCreateOrConnectWithoutUserInput[]
    upsert?: DepositUpsertWithWhereUniqueWithoutUserInput | DepositUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: DepositCreateManyUserInputEnvelope
    set?: DepositWhereUniqueInput | DepositWhereUniqueInput[]
    disconnect?: DepositWhereUniqueInput | DepositWhereUniqueInput[]
    delete?: DepositWhereUniqueInput | DepositWhereUniqueInput[]
    connect?: DepositWhereUniqueInput | DepositWhereUniqueInput[]
    update?: DepositUpdateWithWhereUniqueWithoutUserInput | DepositUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: DepositUpdateManyWithWhereWithoutUserInput | DepositUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: DepositScalarWhereInput | DepositScalarWhereInput[]
  }

  export type DigitalAccountUncheckedUpdateManyWithoutBuyerNestedInput = {
    create?: XOR<DigitalAccountCreateWithoutBuyerInput, DigitalAccountUncheckedCreateWithoutBuyerInput> | DigitalAccountCreateWithoutBuyerInput[] | DigitalAccountUncheckedCreateWithoutBuyerInput[]
    connectOrCreate?: DigitalAccountCreateOrConnectWithoutBuyerInput | DigitalAccountCreateOrConnectWithoutBuyerInput[]
    upsert?: DigitalAccountUpsertWithWhereUniqueWithoutBuyerInput | DigitalAccountUpsertWithWhereUniqueWithoutBuyerInput[]
    createMany?: DigitalAccountCreateManyBuyerInputEnvelope
    set?: DigitalAccountWhereUniqueInput | DigitalAccountWhereUniqueInput[]
    disconnect?: DigitalAccountWhereUniqueInput | DigitalAccountWhereUniqueInput[]
    delete?: DigitalAccountWhereUniqueInput | DigitalAccountWhereUniqueInput[]
    connect?: DigitalAccountWhereUniqueInput | DigitalAccountWhereUniqueInput[]
    update?: DigitalAccountUpdateWithWhereUniqueWithoutBuyerInput | DigitalAccountUpdateWithWhereUniqueWithoutBuyerInput[]
    updateMany?: DigitalAccountUpdateManyWithWhereWithoutBuyerInput | DigitalAccountUpdateManyWithWhereWithoutBuyerInput[]
    deleteMany?: DigitalAccountScalarWhereInput | DigitalAccountScalarWhereInput[]
  }

  export type SmmOrderUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SmmOrderCreateWithoutUserInput, SmmOrderUncheckedCreateWithoutUserInput> | SmmOrderCreateWithoutUserInput[] | SmmOrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SmmOrderCreateOrConnectWithoutUserInput | SmmOrderCreateOrConnectWithoutUserInput[]
    upsert?: SmmOrderUpsertWithWhereUniqueWithoutUserInput | SmmOrderUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SmmOrderCreateManyUserInputEnvelope
    set?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    disconnect?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    delete?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    connect?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    update?: SmmOrderUpdateWithWhereUniqueWithoutUserInput | SmmOrderUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SmmOrderUpdateManyWithWhereWithoutUserInput | SmmOrderUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SmmOrderScalarWhereInput | SmmOrderScalarWhereInput[]
  }

  export type WalletTransactionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<WalletTransactionCreateWithoutUserInput, WalletTransactionUncheckedCreateWithoutUserInput> | WalletTransactionCreateWithoutUserInput[] | WalletTransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WalletTransactionCreateOrConnectWithoutUserInput | WalletTransactionCreateOrConnectWithoutUserInput[]
    upsert?: WalletTransactionUpsertWithWhereUniqueWithoutUserInput | WalletTransactionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: WalletTransactionCreateManyUserInputEnvelope
    set?: WalletTransactionWhereUniqueInput | WalletTransactionWhereUniqueInput[]
    disconnect?: WalletTransactionWhereUniqueInput | WalletTransactionWhereUniqueInput[]
    delete?: WalletTransactionWhereUniqueInput | WalletTransactionWhereUniqueInput[]
    connect?: WalletTransactionWhereUniqueInput | WalletTransactionWhereUniqueInput[]
    update?: WalletTransactionUpdateWithWhereUniqueWithoutUserInput | WalletTransactionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: WalletTransactionUpdateManyWithWhereWithoutUserInput | WalletTransactionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: WalletTransactionScalarWhereInput | WalletTransactionScalarWhereInput[]
  }

  export type SmmOrderCreateNestedManyWithoutServiceInput = {
    create?: XOR<SmmOrderCreateWithoutServiceInput, SmmOrderUncheckedCreateWithoutServiceInput> | SmmOrderCreateWithoutServiceInput[] | SmmOrderUncheckedCreateWithoutServiceInput[]
    connectOrCreate?: SmmOrderCreateOrConnectWithoutServiceInput | SmmOrderCreateOrConnectWithoutServiceInput[]
    createMany?: SmmOrderCreateManyServiceInputEnvelope
    connect?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
  }

  export type SmmOrderUncheckedCreateNestedManyWithoutServiceInput = {
    create?: XOR<SmmOrderCreateWithoutServiceInput, SmmOrderUncheckedCreateWithoutServiceInput> | SmmOrderCreateWithoutServiceInput[] | SmmOrderUncheckedCreateWithoutServiceInput[]
    connectOrCreate?: SmmOrderCreateOrConnectWithoutServiceInput | SmmOrderCreateOrConnectWithoutServiceInput[]
    createMany?: SmmOrderCreateManyServiceInputEnvelope
    connect?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
  }

  export type SmmOrderUpdateManyWithoutServiceNestedInput = {
    create?: XOR<SmmOrderCreateWithoutServiceInput, SmmOrderUncheckedCreateWithoutServiceInput> | SmmOrderCreateWithoutServiceInput[] | SmmOrderUncheckedCreateWithoutServiceInput[]
    connectOrCreate?: SmmOrderCreateOrConnectWithoutServiceInput | SmmOrderCreateOrConnectWithoutServiceInput[]
    upsert?: SmmOrderUpsertWithWhereUniqueWithoutServiceInput | SmmOrderUpsertWithWhereUniqueWithoutServiceInput[]
    createMany?: SmmOrderCreateManyServiceInputEnvelope
    set?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    disconnect?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    delete?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    connect?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    update?: SmmOrderUpdateWithWhereUniqueWithoutServiceInput | SmmOrderUpdateWithWhereUniqueWithoutServiceInput[]
    updateMany?: SmmOrderUpdateManyWithWhereWithoutServiceInput | SmmOrderUpdateManyWithWhereWithoutServiceInput[]
    deleteMany?: SmmOrderScalarWhereInput | SmmOrderScalarWhereInput[]
  }

  export type SmmOrderUncheckedUpdateManyWithoutServiceNestedInput = {
    create?: XOR<SmmOrderCreateWithoutServiceInput, SmmOrderUncheckedCreateWithoutServiceInput> | SmmOrderCreateWithoutServiceInput[] | SmmOrderUncheckedCreateWithoutServiceInput[]
    connectOrCreate?: SmmOrderCreateOrConnectWithoutServiceInput | SmmOrderCreateOrConnectWithoutServiceInput[]
    upsert?: SmmOrderUpsertWithWhereUniqueWithoutServiceInput | SmmOrderUpsertWithWhereUniqueWithoutServiceInput[]
    createMany?: SmmOrderCreateManyServiceInputEnvelope
    set?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    disconnect?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    delete?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    connect?: SmmOrderWhereUniqueInput | SmmOrderWhereUniqueInput[]
    update?: SmmOrderUpdateWithWhereUniqueWithoutServiceInput | SmmOrderUpdateWithWhereUniqueWithoutServiceInput[]
    updateMany?: SmmOrderUpdateManyWithWhereWithoutServiceInput | SmmOrderUpdateManyWithWhereWithoutServiceInput[]
    deleteMany?: SmmOrderScalarWhereInput | SmmOrderScalarWhereInput[]
  }

  export type SmmServiceCreateNestedOneWithoutOrdersInput = {
    create?: XOR<SmmServiceCreateWithoutOrdersInput, SmmServiceUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: SmmServiceCreateOrConnectWithoutOrdersInput
    connect?: SmmServiceWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutOrdersInput = {
    create?: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutOrdersInput
    connect?: UserWhereUniqueInput
  }

  export type SmmServiceUpdateOneRequiredWithoutOrdersNestedInput = {
    create?: XOR<SmmServiceCreateWithoutOrdersInput, SmmServiceUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: SmmServiceCreateOrConnectWithoutOrdersInput
    upsert?: SmmServiceUpsertWithoutOrdersInput
    connect?: SmmServiceWhereUniqueInput
    update?: XOR<XOR<SmmServiceUpdateToOneWithWhereWithoutOrdersInput, SmmServiceUpdateWithoutOrdersInput>, SmmServiceUncheckedUpdateWithoutOrdersInput>
  }

  export type UserUpdateOneRequiredWithoutOrdersNestedInput = {
    create?: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutOrdersInput
    upsert?: UserUpsertWithoutOrdersInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutOrdersInput, UserUpdateWithoutOrdersInput>, UserUncheckedUpdateWithoutOrdersInput>
  }

  export type UserCreateNestedOneWithoutDepositsInput = {
    create?: XOR<UserCreateWithoutDepositsInput, UserUncheckedCreateWithoutDepositsInput>
    connectOrCreate?: UserCreateOrConnectWithoutDepositsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutDepositsNestedInput = {
    create?: XOR<UserCreateWithoutDepositsInput, UserUncheckedCreateWithoutDepositsInput>
    connectOrCreate?: UserCreateOrConnectWithoutDepositsInput
    upsert?: UserUpsertWithoutDepositsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutDepositsInput, UserUpdateWithoutDepositsInput>, UserUncheckedUpdateWithoutDepositsInput>
  }

  export type UserCreateNestedOneWithoutPurchasedAccountsInput = {
    create?: XOR<UserCreateWithoutPurchasedAccountsInput, UserUncheckedCreateWithoutPurchasedAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPurchasedAccountsInput
    connect?: UserWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UserUpdateOneWithoutPurchasedAccountsNestedInput = {
    create?: XOR<UserCreateWithoutPurchasedAccountsInput, UserUncheckedCreateWithoutPurchasedAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPurchasedAccountsInput
    upsert?: UserUpsertWithoutPurchasedAccountsInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutPurchasedAccountsInput, UserUpdateWithoutPurchasedAccountsInput>, UserUncheckedUpdateWithoutPurchasedAccountsInput>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UserCreateNestedOneWithoutTransactionsInput = {
    create?: XOR<UserCreateWithoutTransactionsInput, UserUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutTransactionsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutTransactionsNestedInput = {
    create?: XOR<UserCreateWithoutTransactionsInput, UserUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutTransactionsInput
    upsert?: UserUpsertWithoutTransactionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutTransactionsInput, UserUpdateWithoutTransactionsInput>, UserUncheckedUpdateWithoutTransactionsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type DepositCreateWithoutUserInput = {
    amount: number
    transactionId: string
    receiptImage?: string | null
    status?: string
    createdAt?: Date | string
    id?: string
  }

  export type DepositUncheckedCreateWithoutUserInput = {
    amount: number
    transactionId: string
    receiptImage?: string | null
    status?: string
    createdAt?: Date | string
    id?: string
  }

  export type DepositCreateOrConnectWithoutUserInput = {
    where: DepositWhereUniqueInput
    create: XOR<DepositCreateWithoutUserInput, DepositUncheckedCreateWithoutUserInput>
  }

  export type DepositCreateManyUserInputEnvelope = {
    data: DepositCreateManyUserInput | DepositCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type DigitalAccountCreateWithoutBuyerInput = {
    platform: string
    accountType: string
    description?: string | null
    price: number
    credentials: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    soldAt?: Date | string | null
  }

  export type DigitalAccountUncheckedCreateWithoutBuyerInput = {
    id?: number
    platform: string
    accountType: string
    description?: string | null
    price: number
    credentials: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    soldAt?: Date | string | null
  }

  export type DigitalAccountCreateOrConnectWithoutBuyerInput = {
    where: DigitalAccountWhereUniqueInput
    create: XOR<DigitalAccountCreateWithoutBuyerInput, DigitalAccountUncheckedCreateWithoutBuyerInput>
  }

  export type DigitalAccountCreateManyBuyerInputEnvelope = {
    data: DigitalAccountCreateManyBuyerInput | DigitalAccountCreateManyBuyerInput[]
    skipDuplicates?: boolean
  }

  export type SmmOrderCreateWithoutUserInput = {
    providerOrderId?: string | null
    link: string
    quantity: number
    amount: number
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    service: SmmServiceCreateNestedOneWithoutOrdersInput
  }

  export type SmmOrderUncheckedCreateWithoutUserInput = {
    id?: number
    serviceId: number
    providerOrderId?: string | null
    link: string
    quantity: number
    amount: number
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SmmOrderCreateOrConnectWithoutUserInput = {
    where: SmmOrderWhereUniqueInput
    create: XOR<SmmOrderCreateWithoutUserInput, SmmOrderUncheckedCreateWithoutUserInput>
  }

  export type SmmOrderCreateManyUserInputEnvelope = {
    data: SmmOrderCreateManyUserInput | SmmOrderCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type WalletTransactionCreateWithoutUserInput = {
    amount: number
    type: string
    reference?: string | null
    description: string
    createdAt?: Date | string
  }

  export type WalletTransactionUncheckedCreateWithoutUserInput = {
    id?: number
    amount: number
    type: string
    reference?: string | null
    description: string
    createdAt?: Date | string
  }

  export type WalletTransactionCreateOrConnectWithoutUserInput = {
    where: WalletTransactionWhereUniqueInput
    create: XOR<WalletTransactionCreateWithoutUserInput, WalletTransactionUncheckedCreateWithoutUserInput>
  }

  export type WalletTransactionCreateManyUserInputEnvelope = {
    data: WalletTransactionCreateManyUserInput | WalletTransactionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type DepositUpsertWithWhereUniqueWithoutUserInput = {
    where: DepositWhereUniqueInput
    update: XOR<DepositUpdateWithoutUserInput, DepositUncheckedUpdateWithoutUserInput>
    create: XOR<DepositCreateWithoutUserInput, DepositUncheckedCreateWithoutUserInput>
  }

  export type DepositUpdateWithWhereUniqueWithoutUserInput = {
    where: DepositWhereUniqueInput
    data: XOR<DepositUpdateWithoutUserInput, DepositUncheckedUpdateWithoutUserInput>
  }

  export type DepositUpdateManyWithWhereWithoutUserInput = {
    where: DepositScalarWhereInput
    data: XOR<DepositUpdateManyMutationInput, DepositUncheckedUpdateManyWithoutUserInput>
  }

  export type DepositScalarWhereInput = {
    AND?: DepositScalarWhereInput | DepositScalarWhereInput[]
    OR?: DepositScalarWhereInput[]
    NOT?: DepositScalarWhereInput | DepositScalarWhereInput[]
    userId?: IntFilter<"Deposit"> | number
    amount?: FloatFilter<"Deposit"> | number
    transactionId?: StringFilter<"Deposit"> | string
    receiptImage?: StringNullableFilter<"Deposit"> | string | null
    status?: StringFilter<"Deposit"> | string
    createdAt?: DateTimeFilter<"Deposit"> | Date | string
    id?: StringFilter<"Deposit"> | string
  }

  export type DigitalAccountUpsertWithWhereUniqueWithoutBuyerInput = {
    where: DigitalAccountWhereUniqueInput
    update: XOR<DigitalAccountUpdateWithoutBuyerInput, DigitalAccountUncheckedUpdateWithoutBuyerInput>
    create: XOR<DigitalAccountCreateWithoutBuyerInput, DigitalAccountUncheckedCreateWithoutBuyerInput>
  }

  export type DigitalAccountUpdateWithWhereUniqueWithoutBuyerInput = {
    where: DigitalAccountWhereUniqueInput
    data: XOR<DigitalAccountUpdateWithoutBuyerInput, DigitalAccountUncheckedUpdateWithoutBuyerInput>
  }

  export type DigitalAccountUpdateManyWithWhereWithoutBuyerInput = {
    where: DigitalAccountScalarWhereInput
    data: XOR<DigitalAccountUpdateManyMutationInput, DigitalAccountUncheckedUpdateManyWithoutBuyerInput>
  }

  export type DigitalAccountScalarWhereInput = {
    AND?: DigitalAccountScalarWhereInput | DigitalAccountScalarWhereInput[]
    OR?: DigitalAccountScalarWhereInput[]
    NOT?: DigitalAccountScalarWhereInput | DigitalAccountScalarWhereInput[]
    id?: IntFilter<"DigitalAccount"> | number
    platform?: StringFilter<"DigitalAccount"> | string
    accountType?: StringFilter<"DigitalAccount"> | string
    description?: StringNullableFilter<"DigitalAccount"> | string | null
    price?: FloatFilter<"DigitalAccount"> | number
    credentials?: StringFilter<"DigitalAccount"> | string
    status?: StringFilter<"DigitalAccount"> | string
    createdAt?: DateTimeFilter<"DigitalAccount"> | Date | string
    updatedAt?: DateTimeFilter<"DigitalAccount"> | Date | string
    buyerId?: IntNullableFilter<"DigitalAccount"> | number | null
    soldAt?: DateTimeNullableFilter<"DigitalAccount"> | Date | string | null
  }

  export type SmmOrderUpsertWithWhereUniqueWithoutUserInput = {
    where: SmmOrderWhereUniqueInput
    update: XOR<SmmOrderUpdateWithoutUserInput, SmmOrderUncheckedUpdateWithoutUserInput>
    create: XOR<SmmOrderCreateWithoutUserInput, SmmOrderUncheckedCreateWithoutUserInput>
  }

  export type SmmOrderUpdateWithWhereUniqueWithoutUserInput = {
    where: SmmOrderWhereUniqueInput
    data: XOR<SmmOrderUpdateWithoutUserInput, SmmOrderUncheckedUpdateWithoutUserInput>
  }

  export type SmmOrderUpdateManyWithWhereWithoutUserInput = {
    where: SmmOrderScalarWhereInput
    data: XOR<SmmOrderUpdateManyMutationInput, SmmOrderUncheckedUpdateManyWithoutUserInput>
  }

  export type SmmOrderScalarWhereInput = {
    AND?: SmmOrderScalarWhereInput | SmmOrderScalarWhereInput[]
    OR?: SmmOrderScalarWhereInput[]
    NOT?: SmmOrderScalarWhereInput | SmmOrderScalarWhereInput[]
    id?: IntFilter<"SmmOrder"> | number
    userId?: IntFilter<"SmmOrder"> | number
    serviceId?: IntFilter<"SmmOrder"> | number
    providerOrderId?: StringNullableFilter<"SmmOrder"> | string | null
    link?: StringFilter<"SmmOrder"> | string
    quantity?: IntFilter<"SmmOrder"> | number
    amount?: FloatFilter<"SmmOrder"> | number
    status?: StringFilter<"SmmOrder"> | string
    createdAt?: DateTimeFilter<"SmmOrder"> | Date | string
    updatedAt?: DateTimeFilter<"SmmOrder"> | Date | string
  }

  export type WalletTransactionUpsertWithWhereUniqueWithoutUserInput = {
    where: WalletTransactionWhereUniqueInput
    update: XOR<WalletTransactionUpdateWithoutUserInput, WalletTransactionUncheckedUpdateWithoutUserInput>
    create: XOR<WalletTransactionCreateWithoutUserInput, WalletTransactionUncheckedCreateWithoutUserInput>
  }

  export type WalletTransactionUpdateWithWhereUniqueWithoutUserInput = {
    where: WalletTransactionWhereUniqueInput
    data: XOR<WalletTransactionUpdateWithoutUserInput, WalletTransactionUncheckedUpdateWithoutUserInput>
  }

  export type WalletTransactionUpdateManyWithWhereWithoutUserInput = {
    where: WalletTransactionScalarWhereInput
    data: XOR<WalletTransactionUpdateManyMutationInput, WalletTransactionUncheckedUpdateManyWithoutUserInput>
  }

  export type WalletTransactionScalarWhereInput = {
    AND?: WalletTransactionScalarWhereInput | WalletTransactionScalarWhereInput[]
    OR?: WalletTransactionScalarWhereInput[]
    NOT?: WalletTransactionScalarWhereInput | WalletTransactionScalarWhereInput[]
    id?: IntFilter<"WalletTransaction"> | number
    userId?: IntFilter<"WalletTransaction"> | number
    amount?: FloatFilter<"WalletTransaction"> | number
    type?: StringFilter<"WalletTransaction"> | string
    reference?: StringNullableFilter<"WalletTransaction"> | string | null
    description?: StringFilter<"WalletTransaction"> | string
    createdAt?: DateTimeFilter<"WalletTransaction"> | Date | string
  }

  export type SmmOrderCreateWithoutServiceInput = {
    providerOrderId?: string | null
    link: string
    quantity: number
    amount: number
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutOrdersInput
  }

  export type SmmOrderUncheckedCreateWithoutServiceInput = {
    id?: number
    userId: number
    providerOrderId?: string | null
    link: string
    quantity: number
    amount: number
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SmmOrderCreateOrConnectWithoutServiceInput = {
    where: SmmOrderWhereUniqueInput
    create: XOR<SmmOrderCreateWithoutServiceInput, SmmOrderUncheckedCreateWithoutServiceInput>
  }

  export type SmmOrderCreateManyServiceInputEnvelope = {
    data: SmmOrderCreateManyServiceInput | SmmOrderCreateManyServiceInput[]
    skipDuplicates?: boolean
  }

  export type SmmOrderUpsertWithWhereUniqueWithoutServiceInput = {
    where: SmmOrderWhereUniqueInput
    update: XOR<SmmOrderUpdateWithoutServiceInput, SmmOrderUncheckedUpdateWithoutServiceInput>
    create: XOR<SmmOrderCreateWithoutServiceInput, SmmOrderUncheckedCreateWithoutServiceInput>
  }

  export type SmmOrderUpdateWithWhereUniqueWithoutServiceInput = {
    where: SmmOrderWhereUniqueInput
    data: XOR<SmmOrderUpdateWithoutServiceInput, SmmOrderUncheckedUpdateWithoutServiceInput>
  }

  export type SmmOrderUpdateManyWithWhereWithoutServiceInput = {
    where: SmmOrderScalarWhereInput
    data: XOR<SmmOrderUpdateManyMutationInput, SmmOrderUncheckedUpdateManyWithoutServiceInput>
  }

  export type SmmServiceCreateWithoutOrdersInput = {
    sizzleServiceId: string
    name: string
    category: string
    description?: string | null
    providerPrice: number
    sellingPrice: number
    minQuantity: number
    maxQuantity: number
    status?: string
    createdAt?: Date | string
  }

  export type SmmServiceUncheckedCreateWithoutOrdersInput = {
    id?: number
    sizzleServiceId: string
    name: string
    category: string
    description?: string | null
    providerPrice: number
    sellingPrice: number
    minQuantity: number
    maxQuantity: number
    status?: string
    createdAt?: Date | string
  }

  export type SmmServiceCreateOrConnectWithoutOrdersInput = {
    where: SmmServiceWhereUniqueInput
    create: XOR<SmmServiceCreateWithoutOrdersInput, SmmServiceUncheckedCreateWithoutOrdersInput>
  }

  export type UserCreateWithoutOrdersInput = {
    name: string
    email: string
    password: string
    phone?: string | null
    walletBalance?: number
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deposits?: DepositCreateNestedManyWithoutUserInput
    purchasedAccounts?: DigitalAccountCreateNestedManyWithoutBuyerInput
    transactions?: WalletTransactionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutOrdersInput = {
    id?: number
    name: string
    email: string
    password: string
    phone?: string | null
    walletBalance?: number
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deposits?: DepositUncheckedCreateNestedManyWithoutUserInput
    purchasedAccounts?: DigitalAccountUncheckedCreateNestedManyWithoutBuyerInput
    transactions?: WalletTransactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutOrdersInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
  }

  export type SmmServiceUpsertWithoutOrdersInput = {
    update: XOR<SmmServiceUpdateWithoutOrdersInput, SmmServiceUncheckedUpdateWithoutOrdersInput>
    create: XOR<SmmServiceCreateWithoutOrdersInput, SmmServiceUncheckedCreateWithoutOrdersInput>
    where?: SmmServiceWhereInput
  }

  export type SmmServiceUpdateToOneWithWhereWithoutOrdersInput = {
    where?: SmmServiceWhereInput
    data: XOR<SmmServiceUpdateWithoutOrdersInput, SmmServiceUncheckedUpdateWithoutOrdersInput>
  }

  export type SmmServiceUpdateWithoutOrdersInput = {
    sizzleServiceId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    providerPrice?: FloatFieldUpdateOperationsInput | number
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    minQuantity?: IntFieldUpdateOperationsInput | number
    maxQuantity?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SmmServiceUncheckedUpdateWithoutOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    sizzleServiceId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    providerPrice?: FloatFieldUpdateOperationsInput | number
    sellingPrice?: FloatFieldUpdateOperationsInput | number
    minQuantity?: IntFieldUpdateOperationsInput | number
    maxQuantity?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpsertWithoutOrdersInput = {
    update: XOR<UserUpdateWithoutOrdersInput, UserUncheckedUpdateWithoutOrdersInput>
    create: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutOrdersInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutOrdersInput, UserUncheckedUpdateWithoutOrdersInput>
  }

  export type UserUpdateWithoutOrdersInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    walletBalance?: FloatFieldUpdateOperationsInput | number
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deposits?: DepositUpdateManyWithoutUserNestedInput
    purchasedAccounts?: DigitalAccountUpdateManyWithoutBuyerNestedInput
    transactions?: WalletTransactionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    walletBalance?: FloatFieldUpdateOperationsInput | number
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deposits?: DepositUncheckedUpdateManyWithoutUserNestedInput
    purchasedAccounts?: DigitalAccountUncheckedUpdateManyWithoutBuyerNestedInput
    transactions?: WalletTransactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutDepositsInput = {
    name: string
    email: string
    password: string
    phone?: string | null
    walletBalance?: number
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    purchasedAccounts?: DigitalAccountCreateNestedManyWithoutBuyerInput
    orders?: SmmOrderCreateNestedManyWithoutUserInput
    transactions?: WalletTransactionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutDepositsInput = {
    id?: number
    name: string
    email: string
    password: string
    phone?: string | null
    walletBalance?: number
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    purchasedAccounts?: DigitalAccountUncheckedCreateNestedManyWithoutBuyerInput
    orders?: SmmOrderUncheckedCreateNestedManyWithoutUserInput
    transactions?: WalletTransactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutDepositsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutDepositsInput, UserUncheckedCreateWithoutDepositsInput>
  }

  export type UserUpsertWithoutDepositsInput = {
    update: XOR<UserUpdateWithoutDepositsInput, UserUncheckedUpdateWithoutDepositsInput>
    create: XOR<UserCreateWithoutDepositsInput, UserUncheckedCreateWithoutDepositsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutDepositsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutDepositsInput, UserUncheckedUpdateWithoutDepositsInput>
  }

  export type UserUpdateWithoutDepositsInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    walletBalance?: FloatFieldUpdateOperationsInput | number
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    purchasedAccounts?: DigitalAccountUpdateManyWithoutBuyerNestedInput
    orders?: SmmOrderUpdateManyWithoutUserNestedInput
    transactions?: WalletTransactionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutDepositsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    walletBalance?: FloatFieldUpdateOperationsInput | number
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    purchasedAccounts?: DigitalAccountUncheckedUpdateManyWithoutBuyerNestedInput
    orders?: SmmOrderUncheckedUpdateManyWithoutUserNestedInput
    transactions?: WalletTransactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutPurchasedAccountsInput = {
    name: string
    email: string
    password: string
    phone?: string | null
    walletBalance?: number
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deposits?: DepositCreateNestedManyWithoutUserInput
    orders?: SmmOrderCreateNestedManyWithoutUserInput
    transactions?: WalletTransactionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutPurchasedAccountsInput = {
    id?: number
    name: string
    email: string
    password: string
    phone?: string | null
    walletBalance?: number
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deposits?: DepositUncheckedCreateNestedManyWithoutUserInput
    orders?: SmmOrderUncheckedCreateNestedManyWithoutUserInput
    transactions?: WalletTransactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutPurchasedAccountsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutPurchasedAccountsInput, UserUncheckedCreateWithoutPurchasedAccountsInput>
  }

  export type UserUpsertWithoutPurchasedAccountsInput = {
    update: XOR<UserUpdateWithoutPurchasedAccountsInput, UserUncheckedUpdateWithoutPurchasedAccountsInput>
    create: XOR<UserCreateWithoutPurchasedAccountsInput, UserUncheckedCreateWithoutPurchasedAccountsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutPurchasedAccountsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutPurchasedAccountsInput, UserUncheckedUpdateWithoutPurchasedAccountsInput>
  }

  export type UserUpdateWithoutPurchasedAccountsInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    walletBalance?: FloatFieldUpdateOperationsInput | number
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deposits?: DepositUpdateManyWithoutUserNestedInput
    orders?: SmmOrderUpdateManyWithoutUserNestedInput
    transactions?: WalletTransactionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutPurchasedAccountsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    walletBalance?: FloatFieldUpdateOperationsInput | number
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deposits?: DepositUncheckedUpdateManyWithoutUserNestedInput
    orders?: SmmOrderUncheckedUpdateManyWithoutUserNestedInput
    transactions?: WalletTransactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutTransactionsInput = {
    name: string
    email: string
    password: string
    phone?: string | null
    walletBalance?: number
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deposits?: DepositCreateNestedManyWithoutUserInput
    purchasedAccounts?: DigitalAccountCreateNestedManyWithoutBuyerInput
    orders?: SmmOrderCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutTransactionsInput = {
    id?: number
    name: string
    email: string
    password: string
    phone?: string | null
    walletBalance?: number
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deposits?: DepositUncheckedCreateNestedManyWithoutUserInput
    purchasedAccounts?: DigitalAccountUncheckedCreateNestedManyWithoutBuyerInput
    orders?: SmmOrderUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutTransactionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutTransactionsInput, UserUncheckedCreateWithoutTransactionsInput>
  }

  export type UserUpsertWithoutTransactionsInput = {
    update: XOR<UserUpdateWithoutTransactionsInput, UserUncheckedUpdateWithoutTransactionsInput>
    create: XOR<UserCreateWithoutTransactionsInput, UserUncheckedCreateWithoutTransactionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutTransactionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutTransactionsInput, UserUncheckedUpdateWithoutTransactionsInput>
  }

  export type UserUpdateWithoutTransactionsInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    walletBalance?: FloatFieldUpdateOperationsInput | number
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deposits?: DepositUpdateManyWithoutUserNestedInput
    purchasedAccounts?: DigitalAccountUpdateManyWithoutBuyerNestedInput
    orders?: SmmOrderUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutTransactionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    walletBalance?: FloatFieldUpdateOperationsInput | number
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deposits?: DepositUncheckedUpdateManyWithoutUserNestedInput
    purchasedAccounts?: DigitalAccountUncheckedUpdateManyWithoutBuyerNestedInput
    orders?: SmmOrderUncheckedUpdateManyWithoutUserNestedInput
  }

  export type DepositCreateManyUserInput = {
    amount: number
    transactionId: string
    receiptImage?: string | null
    status?: string
    createdAt?: Date | string
    id?: string
  }

  export type DigitalAccountCreateManyBuyerInput = {
    id?: number
    platform: string
    accountType: string
    description?: string | null
    price: number
    credentials: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    soldAt?: Date | string | null
  }

  export type SmmOrderCreateManyUserInput = {
    id?: number
    serviceId: number
    providerOrderId?: string | null
    link: string
    quantity: number
    amount: number
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WalletTransactionCreateManyUserInput = {
    id?: number
    amount: number
    type: string
    reference?: string | null
    description: string
    createdAt?: Date | string
  }

  export type DepositUpdateWithoutUserInput = {
    amount?: FloatFieldUpdateOperationsInput | number
    transactionId?: StringFieldUpdateOperationsInput | string
    receiptImage?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    id?: StringFieldUpdateOperationsInput | string
  }

  export type DepositUncheckedUpdateWithoutUserInput = {
    amount?: FloatFieldUpdateOperationsInput | number
    transactionId?: StringFieldUpdateOperationsInput | string
    receiptImage?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    id?: StringFieldUpdateOperationsInput | string
  }

  export type DepositUncheckedUpdateManyWithoutUserInput = {
    amount?: FloatFieldUpdateOperationsInput | number
    transactionId?: StringFieldUpdateOperationsInput | string
    receiptImage?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    id?: StringFieldUpdateOperationsInput | string
  }

  export type DigitalAccountUpdateWithoutBuyerInput = {
    platform?: StringFieldUpdateOperationsInput | string
    accountType?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    credentials?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    soldAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DigitalAccountUncheckedUpdateWithoutBuyerInput = {
    id?: IntFieldUpdateOperationsInput | number
    platform?: StringFieldUpdateOperationsInput | string
    accountType?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    credentials?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    soldAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DigitalAccountUncheckedUpdateManyWithoutBuyerInput = {
    id?: IntFieldUpdateOperationsInput | number
    platform?: StringFieldUpdateOperationsInput | string
    accountType?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    credentials?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    soldAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SmmOrderUpdateWithoutUserInput = {
    providerOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    link?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    service?: SmmServiceUpdateOneRequiredWithoutOrdersNestedInput
  }

  export type SmmOrderUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    serviceId?: IntFieldUpdateOperationsInput | number
    providerOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    link?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SmmOrderUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    serviceId?: IntFieldUpdateOperationsInput | number
    providerOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    link?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletTransactionUpdateWithoutUserInput = {
    amount?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletTransactionUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletTransactionUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SmmOrderCreateManyServiceInput = {
    id?: number
    userId: number
    providerOrderId?: string | null
    link: string
    quantity: number
    amount: number
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SmmOrderUpdateWithoutServiceInput = {
    providerOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    link?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutOrdersNestedInput
  }

  export type SmmOrderUncheckedUpdateWithoutServiceInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    providerOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    link?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SmmOrderUncheckedUpdateManyWithoutServiceInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    providerOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    link?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}