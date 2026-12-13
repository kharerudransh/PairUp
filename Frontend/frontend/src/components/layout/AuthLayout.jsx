import BrandLogo from "@/components/common/BrandLogo";
import PageTransition from "@/components/layout/PageTransition";

const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <PageTransition className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <BrandLogo className="mb-4 h-11 w-11 rounded-xl" />
          <span className="text-xs font-medium uppercase tracking-widest text-text-muted">
            PairUp
          </span>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-text">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1.5 text-sm text-text-muted">{subtitle}</p>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          {children}
        </div>
      </div>
    </PageTransition>
  );
};

export default AuthLayout;
