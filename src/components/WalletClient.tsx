"use client";

import { useState, useTransition, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Wallet,
  Copy,
  Check,
  UploadCloud,
  History,
  Clock,
  CheckCircle2,
  XCircle,
  FileImage,
  ArrowUpRight,
  ArrowDownLeft,
  AlertCircle
} from "lucide-react";
import { createDepositAction } from "@/app/actions/deposits";

interface Deposit {
  id: string;
  amount: number;
  transactionId: string;
  receiptImage: string | null;
  status: string;
  createdAt: Date;
}

interface WalletTransaction {
  id: number;
  amount: number;
  type: string;
  reference: string | null;
  description: string;
  createdAt: Date;
}

interface WalletClientProps {
  deposits: Deposit[];
  transactions: WalletTransaction[];
}

export default function WalletClient({ deposits, transactions }: WalletClientProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isPending, startTransition] = useTransition();
  const [activeTab, setActiveTab] = useState<"deposits" | "tx">("deposits");

  // Form State
  const [amount, setAmount] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [receiptFile, setReceiptFile] = useState<File | null>(null);

  // Feedback
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const accountDetails = {
    bank: "OPay",
    number: "9135329499",
    name: "SocialNest SMM",
  };

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(accountDetails.number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setReceiptFile(e.target.files[0]);
    }
  };

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!amount || !transactionId || !receiptFile) {
      setError("Please fill in the amount, transaction ID, and upload a receipt screenshot.");
      return;
    }

    const amt = parseFloat(amount);
    if (isNaN(amt) || amt < 1000) {
      setError("Minimum manual deposit is ₦1,000.");
      return;
    }

    const formData = new FormData();
    formData.append("amount", amount);
    formData.append("transactionId", transactionId);
    formData.append("receiptFile", receiptFile);

    startTransition(async () => {
      const res = await createDepositAction(null, formData);
      if (res.success) {
        setSuccess("Deposit proof submitted successfully. An administrator will verify it shortly.");
        setAmount("");
        setTransactionId("");
        setReceiptFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
        router.refresh();
      } else {
        setError(res.error || "Submission failed.");
      }
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

      {/* Left Column: Transfer Instructions & Form */}
      <div className="lg:col-span-5 space-y-6">

        {/* OPay bank details */}
        <div className="bg-brand-navy-light border border-white/5 p-6 rounded-2xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Wallet size={18} className="text-brand-emerald" />
            <span>OPay Bank Transfer details</span>
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Please transfer the amount you want to deposit into our business account below:
          </p>

          <div className="space-y-3 bg-brand-navy p-4 rounded-xl border border-white/5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 font-medium">Bank Name</span>
              <span className="text-white font-bold">{accountDetails.bank}</span>
            </div>

            <div className="flex justify-between items-center text-xs border-t border-white/5 pt-3">
              <span className="text-slate-500 font-medium">Account Name</span>
              <span className="text-white font-bold">{accountDetails.name}</span>
            </div>

            <div className="flex justify-between items-center text-xs border-t border-white/5 pt-3">
              <span className="text-slate-500 font-medium">Account Number</span>
              <div className="flex items-center gap-1.5">
                <span className="text-brand-emerald font-mono font-bold text-sm">
                  {accountDetails.number}
                </span>
                <button
                  onClick={handleCopyNumber}
                  type="button"
                  className="text-slate-400 hover:text-white p-1 transition-colors"
                  title="Copy Account Number"
                >
                  {copied ? <Check size={14} className="text-brand-emerald" /> : <Copy size={14} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Form panel */}
        <div className="bg-brand-navy-light border border-white/5 p-6 rounded-2xl space-y-5">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400">
            Submit Deposit Proof
          </h3>

          {error && (
            <div className="flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-3.5 text-xs text-red-400">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{error}</p>
            </div>
          )}

          {success && (
            <div className="flex items-start gap-3 rounded-lg border border-brand-emerald/20 bg-brand-emerald/10 p-3.5 text-xs text-brand-emerald">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{success}</p>
            </div>
          )}

          <form onSubmit={handleDepositSubmit} className="space-y-4">

            {/* Amount */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Deposit Amount (₦)
              </label>
              <input
                type="number"
                required
                min="1000"
                placeholder="Minimum 1000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all"
              />
            </div>

            {/* Transaction ID */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Transaction ID / Ref
              </label>
              <input
                type="text"
                required
                placeholder="Copy from bank app"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all"
              />
            </div>

            {/* File Receipt */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Receipt Screenshot
              </label>

              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-white/10 rounded-lg p-5 flex flex-col items-center justify-center cursor-pointer hover:border-brand-emerald/40 transition-colors bg-brand-navy/30"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />

                {receiptFile ? (
                  <div className="flex flex-col items-center gap-2">
                    <FileImage className="h-8 w-8 text-brand-emerald" />
                    <p className="text-xs text-white font-semibold truncate max-w-[200px]">
                      {receiptFile.name}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {(receiptFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                ) : (
                  <div className="text-center space-y-1">
                    <UploadCloud className="h-8 w-8 text-slate-400 mx-auto" />
                    <p className="text-xs text-slate-300 font-semibold">Click to upload screenshot</p>
                    <p className="text-[10px] text-slate-500">Supports JPEG, PNG up to 5MB</p>
                  </div>
                )}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isPending}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-emerald py-3 text-sm font-bold text-brand-navy-dark hover:bg-brand-emerald-hover transition-colors disabled:opacity-50"
            >
              {isPending ? (
                <span>Submitting Request...</span>
              ) : (
                <span>Submit Deposit Request</span>
              )}
            </button>
          </form>
        </div>

      </div>

      {/* Right Column: History Tracking tabs */}
      <div className="lg:col-span-7 bg-brand-navy-light border border-white/5 rounded-2xl p-6 space-y-6">

        {/* Tab triggers */}
        <div className="flex justify-between items-center border-b border-white/5 pb-4">
          <h3 className="font-bold text-white flex items-center gap-2">
            <History size={18} className="text-brand-emerald" />
            <span>History logs</span>
          </h3>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("deposits")}
              className={`rounded px-3 py-1 text-xs font-semibold uppercase tracking-wider transition-all ${activeTab === "deposits"
                  ? "bg-brand-emerald text-brand-navy-dark"
                  : "text-slate-400 hover:text-white"
                }`}
            >
              Deposits
            </button>
            <button
              onClick={() => setActiveTab("tx")}
              className={`rounded px-3 py-1 text-xs font-semibold uppercase tracking-wider transition-all ${activeTab === "tx"
                  ? "bg-brand-emerald text-brand-navy-dark"
                  : "text-slate-400 hover:text-white"
                }`}
            >
              Transactions
            </button>
          </div>
        </div>

        {/* Tab content 1: Deposit Requests */}
        {activeTab === "deposits" && (
          <div className="space-y-4">
            {deposits.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-xs">
                No deposit requests submitted yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="text-slate-500 border-b border-white/5">
                      <th className="py-2.5 font-semibold">Amount</th>
                      <th className="py-2.5 font-semibold">Tx ID</th>
                      <th className="py-2.5 font-semibold">Receipt</th>
                      <th className="py-2.5 font-semibold">Status</th>
                      <th className="py-2.5 font-semibold text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-slate-300">
                    {deposits.map((dep) => (
                      <tr key={dep.id} className="hover:bg-white/5 transition-colors">
                        <td className="py-4 font-bold text-white">
                          ₦{dep.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </td>
                        <td className="py-4 font-mono text-slate-400">
                          {dep.transactionId}
                        </td>
                        <td className="py-4 font-mono text-slate-400">
                          {dep.receiptImage ? (
                            <a
                              href={dep.receiptImage ?? undefined}
                              target="_blank"
                              rel="noreferrer"
                              className="text-brand-emerald hover:underline"
                            >
                              View Receipt
                            </a>
                          ) : (
                            <span className="text-slate-600 italic">No receipt</span>
                          )}
                        </td>
                        <td className="py-4">
                          <span
                            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-semibold text-[10px] uppercase tracking-wider ${dep.status === "APPROVED"
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                : dep.status === "PENDING"
                                  ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                  : "bg-red-500/10 text-red-400 border border-red-500/20"
                              }`}
                          >
                            {dep.status === "APPROVED" && <CheckCircle2 size={10} />}
                            {dep.status === "PENDING" && <Clock size={10} />}
                            {dep.status === "REJECTED" && <XCircle size={10} />}
                            <span>{dep.status}</span>
                          </span>
                        </td>
                        <td className="py-4 text-right text-slate-500 font-medium">
                          {new Date(dep.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab content 2: Transactions */}
        {activeTab === "tx" && (
          <div className="space-y-4">
            {transactions.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-xs">
                No transactions recorded.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="text-slate-500 border-b border-white/5">
                      <th className="py-2.5 font-semibold">Description</th>
                      <th className="py-2.5 font-semibold">Type</th>
                      <th className="py-2.5 font-semibold">Date</th>
                      <th className="py-2.5 font-semibold text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-slate-300">
                    {transactions.map((tx) => (
                      <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                        <td className="py-4 font-medium text-slate-200">
                          {tx.description}
                        </td>
                        <td className="py-4">
                          <span
                            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-semibold text-[10px] uppercase tracking-wider ${tx.amount >= 0
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                : "bg-red-500/10 text-red-400 border border-red-500/20"
                              }`}
                          >
                            {tx.amount >= 0 ? <ArrowDownLeft size={10} /> : <ArrowUpRight size={10} />}
                            <span>{tx.type}</span>
                          </span>
                        </td>
                        <td className="py-4 text-slate-400">
                          {new Date(tx.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                        </td>
                        <td
                          className={`py-4 text-right font-black ${tx.amount >= 0 ? "text-brand-emerald" : "text-red-400"
                            }`}
                        >
                          {tx.amount >= 0 ? "+" : ""}
                          ₦{tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
