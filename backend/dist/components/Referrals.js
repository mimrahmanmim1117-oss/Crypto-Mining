"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const UsersIcon_1 = require("../icons/UsersIcon");
const getStatusColor = (status) => {
    switch (status) {
        case 'Active': return 'border-green-500';
        case 'Suspended': return 'border-red-500';
        case 'Pending': return 'border-yellow-500';
    }
};
const ReferralNode = ({ user, children, allUsers, level }) => {
    return (<div style={{ marginLeft: `${level * 2}rem` }} className="my-2">
      <div className={`bg-white p-3 rounded-lg border-l-4 ${getStatusColor(user.status)} flex items-center justify-between shadow-sm border border-slate-200`}>
        <div className="flex items-center">
            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center mr-3">
                <UsersIcon_1.UsersIcon className="w-5 h-5 text-slate-500"/>
            </div>
            <div>
                <p className="font-mono text-sm font-semibold text-slate-800 truncate" title={user.walletAddress}>{`${user.walletAddress.substring(0, 8)}...${user.walletAddress.substring(user.walletAddress.length - 6)}`}</p>
                <p className="text-xs text-slate-500">{user.location}</p>
            </div>
        </div>
        <div className="text-sm text-right">
            <p className="font-semibold text-slate-800">{user.ethBalance.toFixed(3)} ETH</p>
            <p className="text-xs text-slate-500">{user.joinDate}</p>
        </div>
      </div>
      {children.length > 0 && (<div className="mt-2 pl-6 border-l-2 border-slate-300">
          {children.map(child => {
                const grandChildren = allUsers.filter(u => u.invitationParent === child.walletAddress);
                return <ReferralNode key={child.id} user={child} children={grandChildren} allUsers={allUsers} level={0}/>;
            })}
        </div>)}
    </div>);
};
const AdminReferrals = ({ users }) => {
    const referralTree = (0, react_1.useMemo)(() => {
        const usersByWallet = users.reduce((acc, user) => {
            acc[user.walletAddress] = { ...user, children: [] };
            return acc;
        }, {});
        const rootUsers = [];
        users.forEach(user => {
            if (user.invitationParent && usersByWallet[user.invitationParent]) {
                // This is a child, do nothing here as we build from parents
            }
            else {
                rootUsers.push(user);
            }
        });
        return rootUsers;
    }, [users]);
    return (<div>
      <h1 className="text-3xl font-bold mb-8 text-slate-900">Referral Chains</h1>
      <p className="text-slate-600 mb-6">Visual representation of user invitation hierarchies.</p>
      
      <div className="space-y-6">
        {referralTree.map(rootUser => {
            const children = users.filter(u => u.invitationParent === rootUser.walletAddress);
            return <ReferralNode key={rootUser.id} user={rootUser} children={children} allUsers={users} level={0}/>;
        })}
      </div>
    </div>);
};
exports.default = AdminReferrals;
